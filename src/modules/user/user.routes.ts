import { Router } from "express";
import { protect } from "../../middlewares/protect";
import { authorize } from "../../middlewares/authorize";
import { getProfile, addAddress, getAllUsers } from "./user.controller";

const router = Router();

// Protect routes
router.use(protect);

router.get("/me", getProfile);
router.post("/address", addAddress);

// Admin only
router.get("/", authorize("admin"), getAllUsers);

export default router;