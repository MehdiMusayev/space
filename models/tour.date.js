"use strict";
const { Model } = require("sequelize");

module.exports = (sequelize, DataTypes) => {
  class TourDate extends Model {
    static associate(models) {
      TourDate.belongsTo(models.Tour, { foreignKey: "tourId" });
      TourDate.hasMany(models.Booking, { foreignKey: "tourDateId" });
    }
  }

  TourDate.init({
    tourId: DataTypes.INTEGER,
    startDate: DataTypes.DATE,
    endDate: DataTypes.DATE,
    availableSeats: DataTypes.INTEGER,
  }, { sequelize, modelName: "TourDate" });

  return TourDate;
};