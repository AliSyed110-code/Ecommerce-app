import { Router } from "express";
import { getAddresses, addAddress } from "../controllers/addressController.js";

const router = Router();

router.get("/:userId", getAddresses);
router.post("/add", addAddress);

export default router;
