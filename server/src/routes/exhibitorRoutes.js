import fs from "fs";
import path from "path";
import multer from "multer";
import { Router } from "express";
import {
  getExhibitors,
  upsertMyProfile,
  updateExhibitorStatus,
} from "../controllers/exhibitorController.js";
import { protect } from "../middleware/authMiddleware.js";
import { authorize } from "../middleware/roleMiddleware.js";

const uploadDir = path.resolve("uploads");
if (!fs.existsSync(uploadDir)) fs.mkdirSync(uploadDir, { recursive: true });

const upload = multer({
  dest: uploadDir,
  limits: { fileSize: 5 * 1024 * 1024 },
});

const router = Router();

router.get("/", getExhibitors);
router.put("/profile", protect, authorize("exhibitor"), upload.single("logo"), upsertMyProfile);
router.patch("/:id/status", protect, authorize("admin"), updateExhibitorStatus);

export default router;
