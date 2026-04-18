import asyncHandler from "express-async-handler";
import { Request, Response } from "express";

const db = require("../../models");
const { Tour, Region, Activity, Subscriber, Sequelize } = db;
const { Op } = Sequelize;

export const getHome = asyncHandler(async (_req: Request, res: Response) => {
  const today = new Date();

  const [
    upcomingTours,
    categories,
    featuredTours,
    toursCount,
    regionsCount,
    activitiesCount,
    subscribersCount,
  ] = await Promise.all([
    // Upcoming tours
    Tour.findAll({
      where: {
        date: {
          [Op.gte]: today,
        },
      },
      limit: 6,
      order: [["date", "ASC"]],
      include: [{ model: Region, attributes: ["id", "name", "slug"] }],
    }),

    // Categories (Regions)
    Region.findAll({
      attributes: ["id", "name", "slug"],
      order: [["name", "ASC"]],
    }),

    // Featured tours
    Tour.findAll({
      where: { isFeatured: true },
      limit: 6,
      order: [["date", "ASC"]],
      include: [{ model: Region, attributes: ["id", "name", "slug"] }],
    }),

    // Counts
    Tour.count(),
    Region.count(),
    Activity.count(),
    Subscriber.count(),
  ]);

  const guides = [
    { id: 1, name: "Elvin Q.", role: "Senior Guide" },
    { id: 2, name: "Aysel M.", role: "Mountain Specialist" },
    { id: 3, name: "Rauf K.", role: "City Tour Expert" },
  ];

  res.status(200).json({
    upcomingTours,
    categories,
    guides,
    summary: {
      toursCount,
      regionsCount,
      activitiesCount,
      subscribersCount,
      featuredTours,
    },
  });
});