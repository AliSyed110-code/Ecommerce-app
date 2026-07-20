/**
 * Placeholder image helper. Uses picsum.photos (reliable, photographic).
 * Swap these for real product/CDN images when wiring to live data.
 */
export const img = (seed: string, w = 600, h = 600): string =>
  `https://picsum.photos/seed/${seed}/${w}/${h}`;
