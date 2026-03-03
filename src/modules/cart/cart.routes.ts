import { Router } from "express";
import { protect } from "../../middlewares/protect";
import { authorize } from "../../middlewares/authorize";
import {
  getCart,
  addToCart,
  updateCartItem,
  removeCartItem
} from "./cart.controller";

const router = Router();

router.use(protect, authorize("buyer"));

router.get("/", getCart);
router.post("/", addToCart);
router.put("/", updateCartItem);
router.delete("/:productId", removeCartItem);

export default router;