import { Router } from "express";
import { getBoothsByExpo, reserveBooth } from "../controllers/boothController.js";
import { protect } from "../middleware/authMiddleware.js";
import { authorize } from "../middleware/roleMiddleware.js";

const router = Router();

router.get("/:expoId", protect, getBoothsByExpo);
router.patch("/:id/reserve", protect, authorize("exhibitor", "admin"), reserveBooth);

export default router;
