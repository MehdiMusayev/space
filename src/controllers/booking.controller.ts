import asyncHandler from "express-async-handler";
import { Request, Response } from "express";

const db = require("../../models");
const { Booking, TourDate, sequelize } = db;

export const createBooking = asyncHandler(async (req: Request, res: Response) => {
  const { tourId, tourDateId, userId, seats, totalPrice } = req.body;

  if (!tourId || !tourDateId || !userId || !seats || !totalPrice) {
    res.status(400).json({
      success: false,
      message: "Bütün sahələr doldurulmalıdır",
    });
    return;
  }

  const t = await sequelize.transaction();
  try {
    // Lock əlavə edildi — race condition qarşısı alındı
    const tourDate = await TourDate.findByPk(tourDateId, {
      lock: t.LOCK.UPDATE,
      transaction: t,
    });

    if (!tourDate) {
      await t.rollback();
      res.status(404).json({ success: false, message: "TourDate tapılmadı" });
      return;
    }

    if (tourDate.availableSeats < seats) {
      await t.rollback();
      res.status(400).json({ success: false, message: "Yetəri qədər yer yoxdur" });
      return;
    }

    const booking = await Booking.create(req.body, { transaction: t });

    await tourDate.update(
      { availableSeats: tourDate.availableSeats - seats },
      { transaction: t }
    );

    await t.commit();

    res.status(201).json({ success: true, data: booking });
  } catch (error) {
    await t.rollback();
    throw error;
  }
});