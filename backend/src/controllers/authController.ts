import type { Request, Response } from "express";
import { authService } from "../services/auth.service.js";
import { sendError } from "../utils/sendError.js";

export const signupUser = async (req: Request, res: Response): Promise<void> => {
  try {
    await authService.signup(req.body);
    res.status(201).json({ message: "User created successfully" });
  } catch (error) {
    sendError(res, error);
  }
};

export const loginUser = async (req: Request, res: Response): Promise<void> => {
  try {
    const { token, refreshToken, user } = await authService.login(req.body);
    res.json({ message: "Login successful", token, refreshToken, user });
  } catch (error) {
    sendError(res, error);
  }
};

export const refreshToken = async (
  req: Request,
  res: Response,
): Promise<void> => {
  try {
    const { refreshToken: incoming } = req.body as { refreshToken: string };
    const { token } = await authService.refresh(incoming);
    res.json({ token });
  } catch (error) {
    sendError(res, error);
  }
};
