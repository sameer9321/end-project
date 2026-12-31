import { Router } from "express";
import { getExpos, createExpo, updateExpo, deleteExpo } from "../controllers/expoController.js";
import { protect } from "../middleware/authMiddleware.js";
import { authorize } from "../middleware/roleMiddleware.js";

const router = Router();

router.get("/", getExpos);
router.post("/", protect, authorize("admin"), createExpo);
router.put("/:id", protect, authorize("admin"), updateExpo);
router.delete("/:id", protect, authorize("admin"), deleteExpo);

export default router;
