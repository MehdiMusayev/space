import asyncHandler from "express-async-handler";
import { Request, Response } from "express";

const db = require("../../models");
const { Review } = db;

export const createReview = asyncHandler(async (req: Request, res: Response) => {
  const { tourId, userId, rating, comment } = req.body;

  if (!tourId || !userId || !rating) {
    res.status(400).json({ success: false, message: "tourId, userId və rating mütləqdir" });
    return;
  }

  if (rating < 1 || rating > 5) {
    res.status(400).json({ success: false, message: "Rating 1-5 arasında olmalıdır" });
    return;
  }

  const existing = await Review.findOne({ where: { tourId, userId } });
  if (existing) {
    res.status(400).json({ success: false, message: "Bu tura artıq review yazmısınız" });
    return;
  }

  try {
    const review = await Review.create(req.body);
    res.status(201).json({ success: true, data: review });
  } catch (error: any) {
    // DB constraint xətasını tut
    if (error.name === "SequelizeUniqueConstraintError") {
      res.status(400).json({
        success: false,
        message: "Bu tura artıq review yazmısınız",
      });
      return;
    }
    throw error;
  }
});

export const getReviews = asyncHandler(async (req: Request, res: Response) => {
  const { tourId, activityId } = req.query;

  const where: any = {};
  if (tourId) where.tourId = Number(tourId);
  if (activityId) where.activityId = Number(activityId);

  const reviews = await Review.findAll({
    where,
    order: [["createdAt", "DESC"]],
  });

  res.json({ success: true, data: reviews });
});