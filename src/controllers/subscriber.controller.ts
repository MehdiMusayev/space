import { Request, Response } from "express";
import asyncHandler from "express-async-handler";

const db = require("../../models");
const { Subscriber } = db;

export const subscribe = asyncHandler(async (req: Request, res: Response) => {
  const { email } = req.body;

  if (!email) {
    res.status(400).json({ message: "Email daxil edin" });
    return;
  }

  const [subscriber, created] = await Subscriber.findOrCreate({
    where: { email },
    defaults: { email },
  });

  if (!created) {
    res.status(409).json({ message: "Bu email artıq abunədir" });
    return;
  }

  res.status(201).json({ message: "Uğurla abunə oldunuz!" });
});

export const getSubscribers = asyncHandler(async (req: Request, res: Response) => {
  const subscribers = await Subscriber.findAll();
  res.json(subscribers); // hələ heç kim abone olmayıbsa, [] qaytaracaq
});
