import type { Request, Response } from "express";
import { addressService } from "../services/address.service.js";
import { sendError } from "../utils/sendError.js";

export const addAddress = async (req: Request, res: Response): Promise<void> => {
  try {
    const address = await addressService.add(req.body);
    res.json({ message: "Address added successfully", address });
  } catch (error) {
    sendError(res, error);
  }
};

export const getAddresses = async (
  req: Request,
  res: Response,
): Promise<void> => {
  try {
    const addresses = await addressService.listForUser(
      req.params.userId as string,
    );
    res.json(addresses);
  } catch (error) {
    sendError(res, error);
  }
};
