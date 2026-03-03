import { Router } from "express";
import {
  createProduct,
  updateProduct,
  deleteProduct,
  getAllProducts,
  getSingleProduct,
} from "./product.controller";
import { protect } from "../../middlewares/protect";
import { authorize } from "../../middlewares/authorize";

const router = Router();

// Public routes
router.get("/", getAllProducts);
router.get("/:id", getSingleProduct);

// Seller routes
router.post("/", protect, authorize("seller"), createProduct);
router.put("/:id", protect, authorize("seller"), updateProduct);
router.delete("/:id", protect, authorize("seller"), deleteProduct);

export default router;