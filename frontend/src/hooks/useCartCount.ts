import { useCallback, useEffect, useState } from "react";
import api from "../api/axios";

type CartItemLike = { quantity: number };

/**
 * Live cart item count. Reads the logged-in user's cart from the API and
 * re-syncs whenever a `cartUpdated` window event fires (dispatched after
 * add/remove/update operations elsewhere in the app).
 */
export function useCartCount(): number {
  const [count, setCount] = useState(0);

  const loadCart = useCallback(async () => {
    const userId = localStorage.getItem("userId");
    if (!userId) {
      setCount(0);
      return;
    }
    try {
      const response = await api.get(`/cart/${userId}`);
      const items: CartItemLike[] = response.data?.items ?? [];
      setCount(items.reduce((total, item) => total + item.quantity, 0));
    } catch {
      setCount(0);
    }
  }, []);

  useEffect(() => {
    loadCart();
    window.addEventListener("cartUpdated", loadCart);
    return () => window.removeEventListener("cartUpdated", loadCart);
  }, [loadCart]);

  return count;
}
