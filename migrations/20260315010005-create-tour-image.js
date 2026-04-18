module.exports = {
  async up(queryInterface, Sequelize) {
    await queryInterface.createTable("TourImages", {
      id: { allowNull: false, autoIncrement: true, primaryKey: true, type: Sequelize.INTEGER },
      tourId: { type: Sequelize.INTEGER, references: { model: "Tours", key: "id" }, onDelete: "CASCADE" },
      url: { type: Sequelize.STRING },
      isCover: { type: Sequelize.BOOLEAN, defaultValue: false },
      createdAt: { allowNull: false, type: Sequelize.DATE },
      updatedAt: { allowNull: false, type: Sequelize.DATE },
    });
  },
  async down(queryInterface) {
    await queryInterface.dropTable("TourImages");
  }
};