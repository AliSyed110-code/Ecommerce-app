import { Router } from "express";
import {
  getCart,
  addToCart,
  removeFromCart,
  updateQuantity,
} from "../controllers/cartController.js";

const router = Router();

router.get("/:userId", getCart);
router.post("/add", addToCart);
router.delete("/remove", removeFromCart);
router.put("/update", updateQuantity);

export default router;
