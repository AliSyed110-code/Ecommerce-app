import { Router } from "express";
import { placeOrder } from "../controllers/orderController.js";

const router = Router();

router.post("/place", placeOrder);

export default router;
