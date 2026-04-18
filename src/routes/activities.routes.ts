import { Router } from "express";
import {
  getAllActivities,
  getActivityById,
  getAllActivitiesBySlug,
  createActivity,
  updateActivity,
  deleteActivity,
} from "../controllers/activities.controller";

const router = Router();

router.get("/", getAllActivities);
router.get("/slug/:slug", getAllActivitiesBySlug);
router.get("/:id", getActivityById);
router.post("/", createActivity);
router.put("/:id", updateActivity);
router.delete("/:id", deleteActivity);

export default router;