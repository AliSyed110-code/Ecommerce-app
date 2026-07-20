// One-off: trim transparent padding from the Velora logo and emit a tight PNG.
const fs = require("fs");
const zlib = require("zlib");

const SRC = "C:/Users/SyedAliSadaf/Downloads/velora_logo.png";
const OUT = "src/assets/velora-logo.png";
const PAD = 16;

const b = fs.readFileSync(SRC);
const w = b.readUInt32BE(16);
const h = b.readUInt32BE(20);

let off = 8;
const idat = [];
while (off < b.length) {
  const len = b.readUInt32BE(off);
  const type = b.toString("ascii", off + 4, off + 8);
  if (type === "IDAT") idat.push(b.slice(off + 8, off + 8 + len));
  if (type === "IEND") break;
  off += 12 + len;
}
const rawf = zlib.inflateSync(Buffer.concat(idat));
const stride = w * 4;
const img = Buffer.alloc(stride * h);
const paeth = (a, b2, c) => {
  const p = a + b2 - c,
    pa = Math.abs(p - a),
    pb = Math.abs(p - b2),
    pc = Math.abs(p - c);
  return pa <= pb && pa <= pc ? a : pb <= pc ? b2 : c;
};
let p = 0;
for (let y = 0; y < h; y++) {
  const ft = rawf[p++];
  const row = y * stride;
  for (let i = 0; i < stride; i++) {
    const x = rawf[p++];
    const a = i >= 4 ? img[row + i - 4] : 0;
    const up = y > 0 ? img[row - stride + i] : 0;
    const ul = y > 0 && i >= 4 ? img[row - stride + i - 4] : 0;
    let v;
    if (ft === 0) v = x;
    else if (ft === 1) v = x + a;
    else if (ft === 2) v = x + up;
    else if (ft === 3) v = x + ((a + up) >> 1);
    else v = x + paeth(a, up, ul);
    img[row + i] = v & 255;
  }
}

// bounding box
let minX = w,
  minY = h,
  maxX = 0,
  maxY = 0;
for (let y = 0; y < h; y++)
  for (let x = 0; x < w; x++)
    if (img[y * stride + x * 4 + 3] > 16) {
      if (x < minX) minX = x;
      if (x > maxX) maxX = x;
      if (y < minY) minY = y;
      if (y > maxY) maxY = y;
    }
const x0 = Math.max(0, minX - PAD),
  y0 = Math.max(0, minY - PAD);
const x1 = Math.min(w - 1, maxX + PAD),
  y1 = Math.min(h - 1, maxY + PAD);
const cw = x1 - x0 + 1,
  ch = y1 - y0 + 1;

// crop into a tight RGBA buffer
const cropped = Buffer.alloc(cw * ch * 4);
for (let y = 0; y < ch; y++)
  img.copy(
    cropped,
    y * cw * 4,
    (y0 + y) * stride + x0 * 4,
    (y0 + y) * stride + (x1 + 1) * 4,
  );

// area-average downscale (premultiplied alpha) to TARGET_W to keep the asset light
const TARGET_W = 480;
const ow = Math.min(cw, TARGET_W);
const oh = Math.round((ch * ow) / cw);
const small = Buffer.alloc(ow * oh * 4);
for (let oy = 0; oy < oh; oy++) {
  const sy0 = Math.floor((oy * ch) / oh);
  const sy1 = Math.max(sy0 + 1, Math.floor(((oy + 1) * ch) / oh));
  for (let ox = 0; ox < ow; ox++) {
    const sx0 = Math.floor((ox * cw) / ow);
    const sx1 = Math.max(sx0 + 1, Math.floor(((ox + 1) * cw) / ow));
    let r = 0,
      g = 0,
      bl = 0,
      al = 0,
      n = 0;
    for (let sy = sy0; sy < sy1; sy++)
      for (let sx = sx0; sx < sx1; sx++) {
        const i = (sy * cw + sx) * 4;
        const a = cropped[i + 3] / 255;
        r += cropped[i] * a; // premultiply
        g += cropped[i + 1] * a;
        bl += cropped[i + 2] * a;
        al += cropped[i + 3];
        n++;
      }
    const aAvg = al / n; // 0..255
    const aN = aAvg / 255;
    const o = (oy * ow + ox) * 4;
    small[o] = aN > 0 ? Math.round(r / n / aN) : 0; // un-premultiply
    small[o + 1] = aN > 0 ? Math.round(g / n / aN) : 0;
    small[o + 2] = aN > 0 ? Math.round(bl / n / aN) : 0;
    small[o + 3] = Math.round(aAvg);
  }
}

// filter 0 scanlines from the downscaled image
const cstride = ow * 4;
const out = Buffer.alloc((cstride + 1) * oh);
let q = 0;
for (let y = 0; y < oh; y++) {
  out[q++] = 0;
  small.copy(out, q, y * cstride, (y + 1) * cstride);
  q += cstride;
}
const comp = zlib.deflateSync(out, { level: 9 });

// CRC32
const crcTable = (() => {
  const t = new Int32Array(256);
  for (let n = 0; n < 256; n++) {
    let c = n;
    for (let k = 0; k < 8; k++) c = c & 1 ? 0xedb88320 ^ (c >>> 1) : c >>> 1;
    t[n] = c;
  }
  return t;
})();
const crc32 = (buf) => {
  let c = ~0;
  for (let i = 0; i < buf.length; i++) c = crcTable[(c ^ buf[i]) & 0xff] ^ (c >>> 8);
  return ~c >>> 0;
};
const chunk = (type, data) => {
  const len = Buffer.alloc(4);
  len.writeUInt32BE(data.length, 0);
  const td = Buffer.concat([Buffer.from(type, "ascii"), data]);
  const crc = Buffer.alloc(4);
  crc.writeUInt32BE(crc32(td), 0);
  return Buffer.concat([len, td, crc]);
};
const ihdr = Buffer.alloc(13);
ihdr.writeUInt32BE(ow, 0);
ihdr.writeUInt32BE(oh, 4);
ihdr[8] = 8; // bit depth
ihdr[9] = 6; // RGBA
const png = Buffer.concat([
  Buffer.from([137, 80, 78, 71, 13, 10, 26, 10]),
  chunk("IHDR", ihdr),
  chunk("IDAT", comp),
  chunk("IEND", Buffer.alloc(0)),
]);
fs.writeFileSync(OUT, png);
console.log(`wrote ${OUT} ${ow}x${oh} (${png.length} bytes)`);
