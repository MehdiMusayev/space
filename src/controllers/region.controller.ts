import asyncHandler from "express-async-handler";
import { Request, Response } from "express";

const { Region } = require("../../models");

export const getRegions = asyncHandler(async (req: Request, res: Response) => {
  const regions = await Region.findAll({
    order: [["name", "ASC"]],
    attributes: ["id", "name", "slug"],
  });
  res.json(regions);
});

export const createRegion = asyncHandler(async (req: Request, res: Response) => {
  const { name, slug } = req.body;

  if (!name || !slug) {
    res.status(400).json({ message: "Name and slug are required" });
    return;
  }
  const region = await Region.create({ name, slug });
  res.status(201).json(region);
});

export const updateRegion = asyncHandler(async (req: Request, res: Response) => {
  const region = await Region.findByPk(req.params.id);

  if (!region) {
    res.status(404).json({ message: "Region not found" });
    return;
  }

  const { name, slug } = req.body;
  await region.update({ name, slug });
  res.json(region);
});

export const deleteRegion = asyncHandler(async (req: Request, res: Response) => {
  const region = await Region.findByPk(req.params.id);

  if (!region) {
    res.status(404).json({ message: "Region not found" });
    return;
  }

  await region.destroy();
  res.status(204).send();
});


export const getRegionById = asyncHandler(async (req: Request, res: Response) => {
  const region = await Region.findByPk(req.params.id, {
    attributes: ["id", "name", "slug"],
  });

  if (!region) {
    res.status(404).json({ message: "Region not found" });
    return;
  }
  res.json(region);
});