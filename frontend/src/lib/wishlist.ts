import type { Product } from "../types/ui";

const KEY = "wishlist";

export function getWishlist(): Product[] {
  try {
    const raw = localStorage.getItem(KEY);
    return raw ? (JSON.parse(raw) as Product[]) : [];
  } catch {
    return [];
  }
}

function save(items: Product[]): void {
  localStorage.setItem(KEY, JSON.stringify(items));
  window.dispatchEvent(new Event("wishlistUpdated"));
}

export function isWishlisted(id: string): boolean {
  return getWishlist().some((p) => p.id === id);
}

/** Toggle a product in the wishlist. Returns the new wishlisted state. */
export function toggleWishlist(product: Product): boolean {
  const items = getWishlist();
  const exists = items.some((p) => p.id === product.id);
  save(exists ? items.filter((p) => p.id !== product.id) : [...items, product]);
  return !exists;
}

export function removeFromWishlist(id: string): void {
  save(getWishlist().filter((p) => p.id !== id));
}
