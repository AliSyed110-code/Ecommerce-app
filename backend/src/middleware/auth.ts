import type { Request, Response, NextFunction } from "express";
import { verifyAccessToken } from "../utils/token.js";
import { sendError } from "../utils/sendError.js";
import { HttpError } from "../utils/HttpError.js";
import type { UserRole } from "../models/User.js";

export const requireAuth = (
  req: Request,
  res: Response,
  next: NextFunction,
): void => {
  try {
    const header = req.headers.authorization;
    if (!header || !header.startsWith("Bearer ")) {
      throw new HttpError(401, "Authentication required");
    }
    const payload = verifyAccessToken(header.slice(7));
    req.user = { id: payload.id, role: payload.role };
    next();
  } catch (error) {
    sendError(res, error);
  }
};

export const requireRole = (...roles: UserRole[]) => {
  return (req: Request, res: Response, next: NextFunction): void => {
    if (!req.user) {
      sendError(res, new HttpError(401, "Authentication required"));
      return;
    }
    if (!roles.includes(req.user.role)) {
      sendError(res, new HttpError(403, "Forbidden: insufficient permissions"));
      return;
    }
    next();
  };
};
