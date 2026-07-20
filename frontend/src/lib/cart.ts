import api from "../api/axios";
import { showToast } from "./toast";

/**
 * Adds a product to the logged-in user's cart via the backend, then notifies
 * the rest of the app (cart badge) via the `cartUpdated` event.
 * Shows a toast for both success and the not-logged-in case.
 */
export async function addToCart(
  productId: string,
  name?: string,
  quantity = 1,
): Promise<void> {
  const userId = localStorage.getItem("userId");
  if (!userId) {
    showToast("Please log in to add items to your cart", "info");
    return;
  }
  try {
    await api.post("/cart/add", { userId, productId, quantity });
    window.dispatchEvent(new Event("cartUpdated"));
    showToast(name ? `${name} added to cart` : "Added to cart", "success");
  } catch {
    showToast("Could not add to cart. Please try again.", "error");
  }
}
