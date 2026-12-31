import { Router } from "express";
import { submitFeedback, getFeedback } from "../controllers/feedbackController.js";
import { protect } from "../middleware/authMiddleware.js";
import { authorize } from "../middleware/roleMiddleware.js";

const router = Router();

router.post("/", submitFeedback);
router.get("/", protect, authorize("admin"), getFeedback);

export default router;
