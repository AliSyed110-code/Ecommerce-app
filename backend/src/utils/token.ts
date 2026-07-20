import jwt from "jsonwebtoken";
import { HttpError } from "./HttpError.js";
import type { UserRole } from "../models/User.js";

export type AccessPayload = { id: string; role: UserRole };
export type RefreshPayload = { id: string };

const accessSecret = (): string => {
  const secret = process.env.JWT_SECRET;
  if (!secret) {
    throw new HttpError(500, "JWT secret is not configured");
  }
  return secret;
};

const refreshSecret = (): string =>
  process.env.JWT_REFRESH_SECRET || accessSecret();

export const signAccessToken = (payload: AccessPayload): string =>
  jwt.sign(payload, accessSecret(), { expiresIn: "15m" });

export const signRefreshToken = (payload: RefreshPayload): string =>
  jwt.sign(payload, refreshSecret(), { expiresIn: "7d" });

export const verifyAccessToken = (token: string): AccessPayload => {
  try {
    return jwt.verify(token, accessSecret()) as AccessPayload;
  } catch {
    throw new HttpError(401, "Invalid or expired token");
  }
};

export const verifyRefreshToken = (token: string): RefreshPayload => {
  try {
    return jwt.verify(token, refreshSecret()) as RefreshPayload;
  } catch {
    throw new HttpError(401, "Invalid or expired refresh token");
  }
};
