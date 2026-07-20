import type { IProduct } from "../models/product.js";
import {
  productRepository,
  ProductRepository,
  type ProductFilter,
} from "../repositories/product.repository.js";

export class ProductService {
  constructor(
    private readonly products: ProductRepository = productRepository,
  ) {}

  create(data: Partial<IProduct>) {
    return this.products.create(data);
  }

  list(search?: unknown, category?: unknown) {
    const filter: ProductFilter = {};
    if (typeof search === "string" && search) {
      filter.name = { $regex: search, $options: "i" };
    }
    if (typeof category === "string" && category) {
      filter.category = category;
    }
    return this.products.findAll(filter);
  }

  update(id: string, data: Partial<IProduct>) {
    return this.products.updateById(id, data);
  }

  remove(id: string) {
    return this.products.deleteById(id);
  }
}

export const productService = new ProductService();
