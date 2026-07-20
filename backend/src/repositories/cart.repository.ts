import type { ClientSession, HydratedDocument } from "mongoose";
import Cart, { type ICart } from "../models/cart.js";
import type { IProduct } from "../models/product.js";

export type CartItemInput = { productId: string; quantity: number };
export type CartDocument = HydratedDocument<ICart>;

export class CartRepository {
  findByUserId(userId: string) {
    return Cart.findOne({ userId }).exec();
  }

  findByUserIdPopulated(userId: string, session?: ClientSession) {
    return Cart.findOne({ userId })
      .session(session ?? null)
      .populate<{ items: { productId: IProduct; quantity: number }[] }>(
        "items.productId",
      )
      .exec();
  }

  create(userId: string, items: CartItemInput[]) {
    return Cart.create({ userId, items });
  }

  save(cart: CartDocument) {
    return cart.save();
  }

  clearItems(userId: string, session?: ClientSession) {
    return Cart.findOneAndUpdate({ userId }, { items: [] }, { session }).exec();
  }
}

export const cartRepository = new CartRepository();
