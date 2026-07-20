import {
  cartRepository,
  CartRepository,
} from "../repositories/cart.repository.js";
import { HttpError } from "../utils/HttpError.js";

type AddItemInput = { userId: string; productId: string; quantity?: number };
type RemoveItemInput = { userId: string; productId: string };
type UpdateQuantityInput = {
  userId: string;
  productId: string;
  quantity: number;
};

export class CartService {
  constructor(private readonly carts: CartRepository = cartRepository) {}

  async addItem({ userId, productId, quantity }: AddItemInput) {
    const qty = quantity && quantity > 0 ? quantity : 1;

    let cart = await this.carts.findByUserId(userId);
    if (!cart) {
      cart = await this.carts.create(userId, [{ productId, quantity: qty }]);
    } else {
      const item = cart.items.find(
        (i) => i.productId.toString() === productId,
      );
      if (item) {
        item.quantity += qty;
      } else {
        cart.items.push({ productId, quantity: qty });
      }
      await this.carts.save(cart);
    }
    return cart;
  }

  async removeItem({ userId, productId }: RemoveItemInput) {
    const cart = await this.carts.findByUserId(userId);
    if (!cart) {
      throw new HttpError(404, "Cart not found");
    }
    cart.items = cart.items.filter(
      (i) => i.productId.toString() !== productId,
    ) as typeof cart.items;
    await this.carts.save(cart);
    return cart;
  }

  async updateQuantity({ userId, productId, quantity }: UpdateQuantityInput) {
    const cart = await this.carts.findByUserId(userId);
    if (!cart) {
      throw new HttpError(404, "Cart not found");
    }
    const item = cart.items.find((i) => i.productId.toString() === productId);
    if (!item) {
      throw new HttpError(404, "Item not found in cart");
    }
    item.quantity = quantity;
    await this.carts.save(cart);
    return cart;
  }

  getCart(userId: string) {
    return this.carts.findByUserIdPopulated(userId);
  }
}

export const cartService = new CartService();
