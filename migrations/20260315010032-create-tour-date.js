module.exports = {
  async up(queryInterface, Sequelize) {
    await queryInterface.createTable("TourDates", {
      id: { allowNull: false, autoIncrement: true, primaryKey: true, type: Sequelize.INTEGER },
      tourId: { type: Sequelize.INTEGER, references: { model: "Tours", key: "id" }, onDelete: "CASCADE" },
      startDate: { type: Sequelize.DATE },
      endDate: { type: Sequelize.DATE },
      availableSeats: { type: Sequelize.INTEGER },
      createdAt: { allowNull: false, type: Sequelize.DATE },
      updatedAt: { allowNull: false, type: Sequelize.DATE },
    });
  },
  async down(queryInterface) {
    await queryInterface.dropTable("TourDates");
  }
};