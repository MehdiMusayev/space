"use strict";
const { Model } = require("sequelize");

module.exports = (sequelize, DataTypes) => {
  class Tour extends Model {
    static associate(models) {
      // ✅ relation burada yazılır
      Tour.belongsTo(models.Region, { foreignKey: "regionId" });
      Tour.hasMany(models.TourDate, { foreignKey: "tourId" });
      Tour.hasMany(models.TourImage, { foreignKey: "tourId" });
      Tour.hasMany(models.Review, { foreignKey: "tourId" });
      Tour.hasMany(models.Booking, { foreignKey: "tourId" });
    }
  }

  Tour.init(
    {
      title: DataTypes.STRING,
      slug: DataTypes.STRING,
      date: DataTypes.DATE,
      isFeatured: DataTypes.BOOLEAN,
      regionId: DataTypes.INTEGER,
    },
    {
      sequelize, // ✅ burda olmalıdır
      modelName: "Tour",
    }
  );

  return Tour;
};