"use strict";
const { Model } = require("sequelize");

module.exports = (sequelize, DataTypes) => {
  class Region extends Model {
    static associate(models) {
      // ✅ relation burada yazılır
      Region.hasMany(models.Tour, { foreignKey: "regionId" });
    }
  }

  Region.init(
    {
      name: DataTypes.STRING,
      slug: DataTypes.STRING,
    },
    {
      sequelize, 
      modelName: "Region",
    }
  );

  return Region;
};