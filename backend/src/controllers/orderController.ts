import type { Request, Response } from "express";
import { orderService } from "../services/order.service.js";
import { sendError } from "../utils/sendError.js";

export const placeOrder = async (req: Request, res: Response): Promise<void> => {
  try {
    const { orderId, order } = await orderService.placeOrder(req.body);
    res.status(201).json({
      message: "Order placed successfully",
      orderId,
      order,
    });
  } catch (error) {
    sendError(res, error);
  }
};
