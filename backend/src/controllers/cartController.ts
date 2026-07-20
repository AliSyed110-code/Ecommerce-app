import type { Request, Response } from "express";
import { cartService } from "../services/cart.service.js";
import { sendError } from "../utils/sendError.js";

export const addToCart = async (req: Request, res: Response): Promise<void> => {
  try {
    const cart = await cartService.addItem(req.body);
    res.json({ message: "Item added to cart successfully", cart });
  } catch (error) {
    sendError(res, error);
  }
};

export const removeFromCart = async (
  req: Request,
  res: Response,
): Promise<void> => {
  try {
    const cart = await cartService.removeItem(req.body);
    res.json({ message: "Item removed from cart successfully", cart });
  } catch (error) {
    sendError(res, error);
  }
};

export const updateQuantity = async (
  req: Request,
  res: Response,
): Promise<void> => {
  try {
    const cart = await cartService.updateQuantity(req.body);
    res.json({ message: "Cart item updated successfully", cart });
  } catch (error) {
    sendError(res, error);
  }
};

export const getCart = async (req: Request, res: Response): Promise<void> => {
  try {
    const cart = await cartService.getCart(req.params.userId as string);
    res.json(cart);
  } catch (error) {
    sendError(res, error);
  }
};
