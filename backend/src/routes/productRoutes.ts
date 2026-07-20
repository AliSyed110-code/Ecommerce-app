import { Router } from "express";
import {
  getProducts,
  createProduct,
  deleteProduct,
  updateProduct,
} from "../controllers/productController.js";
import { requireAuth, requireRole } from "../middleware/auth.js";

const router = Router();

router.get("/", getProducts);
router.post("/add", requireAuth, requireRole("admin"), createProduct);
router.put("/update/:id", requireAuth, requireRole("admin"), updateProduct);
router.delete("/delete/:id", requireAuth, requireRole("admin"), deleteProduct);

export default router;
