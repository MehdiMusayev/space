import { Router } from "express";
import { protect } from "../middlewares/auth.middleware";
import upload from "../middlewares/upload.middleware";
import {
  getProfile,
  updateProfile,
  uploadAvatar,
  deleteAvatar,
} from "../controllers/profile.controller";

const router = Router();

router.get("/", protect, getProfile);
router.put("/", protect, updateProfile);
router.post("/avatar", protect, upload.single("avatar"), uploadAvatar);
router.delete("/avatar", protect, deleteAvatar);

export default router;