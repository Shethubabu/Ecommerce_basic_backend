import { Router } from "express";
import { protect } from "../../middlewares/protect";
import { authorize } from "../../middlewares/authorize";
import { markFeatured, getFeatured } from "./featured.controller";

const router = Router();

// Public route
router.get("/", getFeatured);

// Admin route
router.post("/", protect, authorize("admin"), markFeatured);

export default router;