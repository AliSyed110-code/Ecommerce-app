import { Router } from "express";
import {
  signupUser,
  loginUser,
  refreshToken,
} from "../controllers/authController.js";

const router = Router();

router.post("/signup", signupUser);
router.post("/login", loginUser);
router.post("/refresh", refreshToken);

export default router;
