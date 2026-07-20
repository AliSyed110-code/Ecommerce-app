import type { Response } from "express";
import { HttpError } from "./HttpError.js";
import { getErrorMessage } from "./error.js";

export const sendError = (res: Response, error: unknown): void => {
  if (error instanceof HttpError) {
    res.status(error.statusCode).json({ message: error.message });
    return;
  }
  res
    .status(500)
    .json({ message: "Internal Server Error", error: getErrorMessage(error) });
};
