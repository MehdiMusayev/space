import asyncHandler from "express-async-handler";
import { Request, Response } from "express";

const db = require("../../models");
const { Activity } = db;

export const getAllActivities = asyncHandler(
  async (_req: Request, res: Response) => {
    const activities = await Activity.findAll({
      order: [["name", "ASC"]],
      attributes: ["id", "name", "slug", "isActive"],
    });
    res.status(200).json(activities);
  },
);

export const getActivityById = asyncHandler(
  async (req: Request, res: Response) => {
    const activity = await Activity.findByPk(Number(req.params.id), {
      attributes: ["id", "name", "slug", "isActive"],
    });
    if (!activity) {
      res.status(404).json({ message: "Activity tapılmadı" });
      return;
    }
    res.status(200).json(activity);
  },
);

export const getAllActivitiesBySlug = asyncHandler(
  async (req: Request, res: Response) => {
    const { slug } = req.params;

    const activities = await Activity.findAll({
      where: { slug, isActive: true },
      order: [["name", "ASC"]],
    });

    // findAll null qaytarmır → boş array ola bilər
    if (!activities.length) {
      res.status(404).json({ message: "Aktivliklər tapılmadı" });
      return;
    }

    res.status(200).json(activities);
  },
);

export const createActivity = asyncHandler(
  async (req: Request, res: Response) => {
    const created = await Activity.create(req.body);
    res.status(201).json({ message: "Activity created", data: created });
  },
);

export const updateActivity = asyncHandler(
  async (req: Request, res: Response) => {
    const activity = await Activity.findByPk(Number(req.params.id));
    if (!activity) {
      res.status(404).json({ message: "Activity tapılmadı" });
      return;
    }

    await activity.update(req.body);
    res.status(200).json({ message: "Activity updated", data: activity });
  },
);

export const deleteActivity = asyncHandler(
  async (req: Request, res: Response) => {
    const activity = await Activity.findByPk(Number(req.params.id));
    if (!activity) {
      res.status(404).json({ message: "Activity tapılmadı" });
      return;
    }

    await activity.destroy();
    res.status(200).json({ message: "Activity deleted" });
  },
);
