import { Router } from "express";
import homeRoutes from "./home.routes";
import regionRoutes from "./region.routes";
import tourRoutes from "./tour.routes";
import activitiesRoutes from "./activities.routes";
import subscriberRoutes from "./subscriber.routes";
import bookingRoutes from "./booking.routes";
import reviewRoutes from "./review.routes";
import authRoutes from "./auth.routes";
import profileRoutes from "./profile.routes";

const router = Router();

console.log("✅ routes/index.ts loaded");

router.get("/health", (req, res) => {
  res.json({ ok: true, message: "OFFScape API is running" });
});

router.use("/home", homeRoutes);
router.use("/regions", regionRoutes);
router.use("/auth", authRoutes);
router.use("/tours", tourRoutes);
router.use("/activities", activitiesRoutes);
router.use("/subscriber", subscriberRoutes);
router.use("/bookings", bookingRoutes);
router.use("/reviews", reviewRoutes);
router.use("/profile", profileRoutes);

export default router;
