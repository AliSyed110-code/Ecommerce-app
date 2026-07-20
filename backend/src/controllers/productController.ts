import type { Request, Response } from "express";
import { productService } from "../services/product.service.js";
import { sendError } from "../utils/sendError.js";

export const createProduct = async (
  req: Request,
  res: Response,
): Promise<void> => {
  try {
    const product = await productService.create(req.body);
    res.json({ message: "Product created successfully", product });
  } catch (error) {
    sendError(res, error);
  }
};

export const getProducts = async (
  req: Request,
  res: Response,
): Promise<void> => {
  try {
    const products = await productService.list(
      req.query.search,
      req.query.category,
    );
    res.json(products);
  } catch (error) {
    sendError(res, error);
  }
};

export const updateProduct = async (
  req: Request,
  res: Response,
): Promise<void> => {
  try {
    const updated = await productService.update(
      req.params.id as string,
      req.body,
    );
    res.json({ message: "Product Updated successfully", updated });
  } catch (error) {
    sendError(res, error);
  }
};

export const deleteProduct = async (
  req: Request,
  res: Response,
): Promise<void> => {
  try {
    await productService.remove(req.params.id as string);
    res.json({ message: "Product deleted successfully" });
  } catch (error) {
    sendError(res, error);
  }
};
