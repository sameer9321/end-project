import { Router } from "express";
import { getThreadMessages, sendMessage } from "../controllers/messageController.js";
import { protect } from "../middleware/authMiddleware.js";

const router = Router();

router.get("/:threadId", protect, getThreadMessages);
router.post("/", protect, sendMessage);

export default router;
