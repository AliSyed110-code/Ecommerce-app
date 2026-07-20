import { useEffect, useState } from "react";
import { getWishlist } from "../lib/wishlist";
import type { Product } from "../types/ui";

/** Reactive wishlist contents, synced across components + tabs. */
export function useWishlist(): Product[] {
  const [items, setItems] = useState<Product[]>(getWishlist);

  useEffect(() => {
    const sync = () => setItems(getWishlist());
    window.addEventListener("wishlistUpdated", sync);
    window.addEventListener("storage", sync);
    return () => {
      window.removeEventListener("wishlistUpdated", sync);
      window.removeEventListener("storage", sync);
    };
  }, []);

  return items;
}

export function useWishlistCount(): number {
  return useWishlist().length;
}
