import { Router } from "express";
import {
  registerAttendee,
  registerExhibitor,
  login,
  forgotPassword,
} from "../controllers/authController.js";

const router = Router();

router.post("/register", registerAttendee);
router.post("/register-exhibitor", registerExhibitor);
router.post("/login", login);
router.post("/forgot-password", forgotPassword);

export default router;
