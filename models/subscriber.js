"use strict";
const { Model } = require("sequelize");


module.exports = (sequelize, DataTypes) => {
  class Subscriber extends Model {
    static associate(models) {
        // relation burada yazılır
    }
  }
  Subscriber.init(
    {
      email: { type: DataTypes.STRING, allowNull: false, unique: true },
      isActive: { type: DataTypes.BOOLEAN, defaultValue: true },
    },
    { sequelize, modelName: "Subscriber" }
  );
  return Subscriber;
};
