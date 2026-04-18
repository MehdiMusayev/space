import asyncHandler from "express-async-handler";
import { Request, Response } from "express";

const { Tour, Region } = require("../../models");

export const getTours = asyncHandler(async (req: Request, res: Response) => {
  const { regionId } = req.query;

  const where: any = {};
  if (regionId) where.regionId = Number(regionId);

  const tours = await Tour.findAll({
    where,
    include: [{ model: Region, attributes: ["id", "name", "slug"] }],
    order: [["date", "ASC"]],
  });

  res.json(tours);
});

export const getTourById = asyncHandler(async (req: Request, res: Response) => {
  const tour = await Tour.findByPk(req.params.id, {
    include: [{ model: Region, attributes: ["id", "name", "slug"] }],
  });

  if (!tour) {
    res.status(404).json({ message: "Tour not found" });
    return;
  }
  res.json(tour);
});

export const createTour = asyncHandler(async (req: Request, res: Response) => {
  const created = await Tour.create(req.body);
  res.status(201).json(created);
});

export const updateTour = asyncHandler(async (req: Request, res: Response) => {
  const tour = await Tour.findByPk(req.params.id);
  if (!tour) {
    res.status(404).json({ message: "Tour not found" });
    return;
  }

  await tour.update(req.body);
  res.json({ message: "Tour updated", data: tour });
});

export const deleteTour = asyncHandler(async (req: Request, res: Response) => {
  const tour = await Tour.findByPk(req.params.id);
  if (!tour) {
    res.status(404).json({ message: "Tour not found" });
    return;
  }
  await tour.destroy();
  res.json({ message: "Tour deleted" });
});
