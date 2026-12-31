import { Router } from "express";
import {
  getSessions,
  createSession,
  deleteSession,
  toggleSessionRegistration,
} from "../controllers/sessionController.js";
import { protect } from "../middleware/authMiddleware.js";
import { authorize } from "../middleware/roleMiddleware.js";

const router = Router();

router.get("/", getSessions);
router.post("/", protect, authorize("admin"), createSession);
router.delete("/:id", protect, authorize("admin"), deleteSession);
router.post("/:id/toggle-register", protect, toggleSessionRegistration);

export default router;
