"use strict";
const { Model } = require("sequelize");

module.exports = (sequelize, DataTypes) => {
  class TourImage extends Model {
    static associate(models) {
      TourImage.belongsTo(models.Tour, { foreignKey: "tourId" });
    }
  }

  TourImage.init({
    tourId: DataTypes.INTEGER,
    url: DataTypes.STRING,
    isCover: DataTypes.BOOLEAN,
  }, { sequelize, modelName: "TourImage" });

  return TourImage;
};