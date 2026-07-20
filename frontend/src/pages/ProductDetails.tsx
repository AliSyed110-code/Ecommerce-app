import { useState } from "react";
import { Link, useNavigate, useParams } from "react-router";
import { motion } from "framer-motion";
import {
  FaChevronRight,
  FaCartShopping,
  FaRegHeart,
  FaHeart,
  FaMinus,
  FaPlus,
  FaTruckFast,
  FaShieldHalved,
  FaRotateLeft,
  FaCheck,
} from "react-icons/fa6";
import { useProduct } from "../hooks/useProduct";
import { useQuickView } from "../hooks/useQuickView";
import { addToCart } from "../lib/cart";
import { isWishlisted, toggleWishlist } from "../lib/wishlist";
import Rating from "../components/ui/Rating";
import Badge from "../components/ui/Badge";
import ProductCard from "../components/ui/ProductCard";
import Reveal from "../components/ui/Reveal";

const TABS = [
  { key: "description", label: "Description" },
  { key: "specs", label: "Specifications" },
  { key: "reviews", label: "Reviews" },
] as const;

const colors = [
  { name: "Midnight", hex: "#1e293b" },
  { name: "Violet", hex: "#7c3aed" },
  { name: "Sky", hex: "#38bdf8" },
  { name: "Rose", hex: "#f43f5e" },
];

const sampleReviews = [
  { name: "Daniel R.", rating: 5, text: "Exceeded expectations — premium feel and fast delivery." },
  { name: "Priya S.", rating: 4, text: "Great quality for the price. Would buy again." },
  { name: "Marcus T.", rating: 5, text: "Looks even better in person. Highly recommend." },
];

export default function ProductDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { product, related, loading, notFound } = useProduct(id);
  const { open: openQuickView } = useQuickView();

  const [activeImg, setActiveImg] = useState(0);
  const [qty, setQty] = useState(1);
  const [tab, setTab] = useState<(typeof TABS)[number]["key"]>("description");
  const [activeColor, setActiveColor] = useState(0);
  const [wishlisted, setWishlisted] = useState(() =>
    id ? isWishlisted(id) : false,
  );

  if (loading) {
    return (
      <div className="grid min-h-[60vh] place-items-center">
        <div className="h-12 w-12 animate-spin rounded-full border-4 border-primary-200 border-t-primary-600" />
      </div>
    );
  }

  if (notFound || !product) {
    return (
      <div className="mx-auto grid min-h-[60vh] max-w-md place-items-center px-4 text-center">
        <div>
          <h1 className="text-2xl font-semibold text-slate-900 dark:text-white">
            Product not found
          </h1>
          <p className="mt-2 text-slate-500">
            We couldn't find the product you're looking for.
          </p>
          <Link
            to="/shop"
            className="mt-6 inline-flex items-center gap-2 rounded-full bg-brand px-6 py-3 text-sm font-bold text-white"
          >
            Back to Shop
          </Link>
        </div>
      </div>
    );
  }

  const gallery = [product.image, product.hoverImage].filter(
    Boolean,
  ) as string[];
  const images = gallery.length ? gallery : [product.image];
  const discount = product.originalPrice
    ? Math.round((1 - product.price / product.originalPrice) * 100)
    : 0;

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6">
      {/* Breadcrumb */}
      <nav
        aria-label="Breadcrumb"
        className="flex items-center gap-1.5 text-sm text-slate-400"
      >
        <Link to="/" className="hover:text-primary-600">
          Home
        </Link>
        <FaChevronRight className="h-2.5 w-2.5" />
        <Link to="/shop" className="hover:text-primary-600">
          Shop
        </Link>
        <FaChevronRight className="h-2.5 w-2.5" />
        <span className="truncate font-medium text-slate-600 dark:text-slate-300">
          {product.name}
        </span>
      </nav>

      <div className="mt-6 grid gap-10 lg:grid-cols-2">
        {/* Gallery */}
        <div>
          <div className="relative aspect-square overflow-hidden rounded-3xl bg-slate-100 dark:bg-slate-800">
            <motion.img
              key={activeImg}
              src={images[activeImg]}
              alt={product.name}
              initial={{ opacity: 0, scale: 1.04 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.4 }}
              className="h-full w-full object-cover"
            />
            <div className="absolute left-4 top-4 flex flex-col gap-1.5">
              {product.badge && <Badge label={product.badge} />}
              {discount > 0 && (
                <span className="rounded-full bg-slate-900/85 px-2.5 py-1 text-[11px] font-bold text-white backdrop-blur">
                  -{discount}%
                </span>
              )}
            </div>
          </div>
          {images.length > 1 && (
            <div className="mt-4 flex gap-3">
              {images.map((src, i) => (
                <button
                  key={src}
                  type="button"
                  onClick={() => setActiveImg(i)}
                  aria-label={`View image ${i + 1}`}
                  className={`h-20 w-20 overflow-hidden rounded-xl border-2 transition-colors ${
                    activeImg === i
                      ? "border-primary-600"
                      : "border-transparent hover:border-slate-300"
                  }`}
                >
                  <img src={src} alt="" className="h-full w-full object-cover" />
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Info */}
        <div>
          <span className="text-xs font-semibold uppercase tracking-wide text-primary-600 dark:text-primary-400">
            {product.category}
          </span>
          <h1 className="mt-1 text-2xl font-semibold tracking-tight text-slate-900 sm:text-3xl dark:text-white text-balance">
            {product.name}
          </h1>
          <div className="mt-3 flex flex-wrap items-center gap-3">
            <Rating value={product.rating} reviews={product.reviews} size="md" />
            <span className="inline-flex items-center gap-1.5 text-sm font-medium text-emerald-600">
              <FaCheck className="h-3.5 w-3.5" /> In stock
            </span>
          </div>

          <div className="mt-5 flex items-baseline gap-3">
            <span className="text-3xl font-extrabold text-slate-900 dark:text-white">
              ${product.price.toFixed(2)}
            </span>
            {product.originalPrice && (
              <>
                <span className="text-lg font-medium text-slate-400 line-through">
                  ${product.originalPrice.toFixed(2)}
                </span>
                <span className="rounded-full bg-rose-100 px-2 py-0.5 text-xs font-bold text-rose-600 dark:bg-rose-500/15">
                  Save {discount}%
                </span>
              </>
            )}
          </div>

          <p className="mt-5 text-sm leading-relaxed text-slate-500 dark:text-slate-400">
            Premium {product.category.toLowerCase()} crafted for everyday
            excellence. Thoughtful materials, refined details and a finish built
            to last — a true Velora pick designed to look and feel exceptional.
          </p>

          {/* Color */}
          <div className="mt-6">
            <span className="text-sm font-semibold text-slate-900 dark:text-white">
              Color:{" "}
              <span className="font-normal text-slate-500">
                {colors[activeColor].name}
              </span>
            </span>
            <div className="mt-2 flex gap-2.5">
              {colors.map((c, i) => (
                <button
                  key={c.name}
                  type="button"
                  onClick={() => setActiveColor(i)}
                  aria-label={c.name}
                  className={`h-9 w-9 rounded-full ring-2 ring-offset-2 transition-all ring-offset-white dark:ring-offset-slate-950 ${
                    activeColor === i ? "ring-primary-600" : "ring-transparent"
                  }`}
                  style={{ backgroundColor: c.hex }}
                />
              ))}
            </div>
          </div>

          {/* Quantity + actions */}
          <div className="mt-7 flex flex-wrap items-center gap-3">
            <div className="flex items-center rounded-full border border-slate-200 dark:border-slate-700">
              <button
                type="button"
                aria-label="Decrease quantity"
                onClick={() => setQty((q) => Math.max(1, q - 1))}
                className="grid h-12 w-12 place-items-center rounded-l-full text-slate-600 transition-colors hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-slate-800"
              >
                <FaMinus className="h-3 w-3" />
              </button>
              <span className="w-12 text-center font-bold text-slate-900 dark:text-white">
                {qty}
              </span>
              <button
                type="button"
                aria-label="Increase quantity"
                onClick={() => setQty((q) => q + 1)}
                className="grid h-12 w-12 place-items-center rounded-r-full text-slate-600 transition-colors hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-slate-800"
              >
                <FaPlus className="h-3 w-3" />
              </button>
            </div>
            <button
              type="button"
              onClick={() => addToCart(product.id, product.name, qty)}
              className="inline-flex h-12 flex-1 items-center justify-center gap-2 rounded-full bg-brand px-6 text-sm font-bold text-white shadow-[var(--shadow-glow)] transition-all hover:brightness-110"
            >
              <FaCartShopping className="h-4 w-4" />
              Add to Cart
            </button>
            <button
              type="button"
              onClick={() => setWishlisted(toggleWishlist(product))}
              aria-label="Toggle wishlist"
              aria-pressed={wishlisted}
              className="grid h-12 w-12 place-items-center rounded-full border border-slate-200 text-slate-600 transition-colors hover:border-rose-300 hover:text-rose-500 dark:border-slate-700 dark:text-slate-300"
            >
              {wishlisted ? (
                <FaHeart className="h-5 w-5 text-rose-500" />
              ) : (
                <FaRegHeart className="h-5 w-5" />
              )}
            </button>
          </div>

          <button
            type="button"
            onClick={() => {
              addToCart(product.id, product.name, qty);
              navigate("/cart");
            }}
            className="mt-3 h-12 w-full rounded-full border border-slate-300 text-sm font-bold text-slate-800 transition-colors hover:border-primary-600 hover:text-primary-600 dark:border-slate-700 dark:text-slate-100"
          >
            Buy It Now
          </button>

          {/* Perks */}
          <div className="mt-7 grid gap-3 rounded-2xl border border-slate-100 p-4 sm:grid-cols-3 dark:border-slate-800">
            {[
              { icon: FaTruckFast, label: "Free Shipping", sub: "Over $50" },
              { icon: FaShieldHalved, label: "2-Yr Warranty", sub: "Guaranteed" },
              { icon: FaRotateLeft, label: "30-Day Returns", sub: "No hassle" },
            ].map((perk) => (
              <div key={perk.label} className="flex items-center gap-3">
                <perk.icon className="h-6 w-6 shrink-0 text-primary-600" />
                <div>
                  <div className="text-sm font-semibold text-slate-900 dark:text-white">
                    {perk.label}
                  </div>
                  <div className="text-xs text-slate-400">{perk.sub}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Tabs */}
      <div className="mt-16">
        <div className="flex gap-2 border-b border-slate-200 dark:border-slate-800">
          {TABS.map((t) => (
            <button
              key={t.key}
              type="button"
              onClick={() => setTab(t.key)}
              className={`relative px-4 py-3 text-sm font-semibold transition-colors ${
                tab === t.key
                  ? "text-primary-600"
                  : "text-slate-500 hover:text-slate-800 dark:hover:text-slate-200"
              }`}
            >
              {t.label}
              {tab === t.key && (
                <motion.span
                  layoutId="tab-underline"
                  className="absolute inset-x-0 -bottom-px h-0.5 rounded-full bg-primary-600"
                />
              )}
            </button>
          ))}
        </div>

        <div className="py-6 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
          {tab === "description" && (
            <p className="max-w-3xl">
              The {product.name} blends premium materials with a meticulously
              refined design. Every detail — from the finish to the ergonomics —
              is engineered for daily use without compromise. Backed by Velora's
              quality promise and built to be loved for years.
            </p>
          )}
          {tab === "specs" && (
            <dl className="max-w-2xl divide-y divide-slate-100 dark:divide-slate-800">
              {[
                ["Category", product.category],
                ["Brand", "Velora"],
                ["SKU", product.id.toUpperCase()],
                ["Rating", `${product.rating} / 5`],
                ["Availability", "In stock"],
                ["Warranty", "2 years"],
              ].map(([k, v]) => (
                <div key={k} className="grid grid-cols-2 py-3">
                  <dt className="font-medium text-slate-500">{k}</dt>
                  <dd className="font-semibold text-slate-900 dark:text-white">
                    {v}
                  </dd>
                </div>
              ))}
            </dl>
          )}
          {tab === "reviews" && (
            <div className="grid max-w-3xl gap-4">
              {sampleReviews.map((r) => (
                <div
                  key={r.name}
                  className="rounded-2xl border border-slate-100 p-4 dark:border-slate-800"
                >
                  <div className="flex items-center justify-between">
                    <span className="font-semibold text-slate-900 dark:text-white">
                      {r.name}
                    </span>
                    <Rating value={r.rating} />
                  </div>
                  <p className="mt-2 text-slate-500 dark:text-slate-400">
                    {r.text}
                  </p>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Related */}
      {related.length > 0 && (
        <section className="mt-12">
          <h2 className="mb-6 text-xl font-semibold tracking-tight text-slate-900 sm:text-2xl dark:text-white">
            You May Also Like
          </h2>
          <div className="grid grid-cols-2 gap-4 sm:gap-6 lg:grid-cols-4">
            {related.map((p, i) => (
              <Reveal key={p.id} delay={i * 0.05}>
                <ProductCard
                  product={p}
                  onAddToCart={(prod) => addToCart(prod.id, prod.name)}
                  onQuickView={openQuickView}
                />
              </Reveal>
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
