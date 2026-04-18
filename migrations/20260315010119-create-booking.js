module.exports = {
  async up(queryInterface, Sequelize) {
    await queryInterface.createTable("Bookings", {
      id: { allowNull: false, autoIncrement: true, primaryKey: true, type: Sequelize.INTEGER },
      tourId: { type: Sequelize.INTEGER, references: { model: "Tours", key: "id" }, onDelete: "CASCADE" },
      tourDateId: { type: Sequelize.INTEGER, references: { model: "TourDates", key: "id" } },
      userId: { type: Sequelize.INTEGER },
      seats: { type: Sequelize.INTEGER },
      totalPrice: { type: Sequelize.DECIMAL(10, 2) },
      status: { type: Sequelize.ENUM("pending", "confirmed", "cancelled"), defaultValue: "pending" },
      createdAt: { allowNull: false, type: Sequelize.DATE },
      updatedAt: { allowNull: false, type: Sequelize.DATE },
    });
  },
  async down(queryInterface) {
    await queryInterface.dropTable("Bookings");
  }
};