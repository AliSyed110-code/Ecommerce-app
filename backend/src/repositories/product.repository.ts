import type { ClientSession, Types } from "mongoose";
import Product, { type IProduct } from "../models/product.js";
import { BaseRepository } from "./base.repository.js";

export type ProductFilter = {
  name?: { $regex: string; $options: string };
  category?: string;
};

export class ProductRepository extends BaseRepository<IProduct> {
  constructor() {
    super(Product);
  }

  findAll(filter: ProductFilter) {
    return this.model.find(filter).sort({ createdAt: -1 }).exec();
  }

  decrementStock(
    id: Types.ObjectId | string,
    quantity: number,
    session?: ClientSession,
  ) {
    return this.model
      .findOneAndUpdate(
        { _id: id, inStock: { $gte: quantity } },
        { $inc: { inStock: -quantity } },
        { new: true, session },
      )
      .exec();
  }
}

export const productRepository = new ProductRepository();
