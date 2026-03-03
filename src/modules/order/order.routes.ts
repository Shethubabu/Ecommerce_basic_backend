import { Router } from "express";
import { protect } from "../../middlewares/protect";
import { authorize } from "../../middlewares/authorize";
import { createOrder, getMyOrders, getAllOrders } from "./order.controller";

const router = Router();

// Buyer routes
router.use(protect, authorize("buyer"));
router.post("/", createOrder);
router.get("/", getMyOrders);

// Admin route
router.get("/all", protect, authorize("admin"), getAllOrders);

export default router;