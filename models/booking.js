"use strict";
const { Model } = require("sequelize");

module.exports = (sequelize, DataTypes) => {
  class Booking extends Model {
    static associate(models) {
      Booking.belongsTo(models.Tour, { foreignKey: "tourId" });
      Booking.belongsTo(models.TourDate, { foreignKey: "tourDateId" });
    }
  }

  Booking.init({
    tourId: DataTypes.INTEGER,
    tourDateId: DataTypes.INTEGER,
    userId: DataTypes.INTEGER,
    seats: DataTypes.INTEGER,
    totalPrice: DataTypes.DECIMAL(10, 2),
    status: DataTypes.ENUM("pending", "confirmed", "cancelled"),
  }, { sequelize, modelName: "Booking" });

  return Booking;
};