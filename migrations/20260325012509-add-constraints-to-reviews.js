
module.exports = {
  async up(queryInterface, Sequelize) {
    await queryInterface.addConstraint("Reviews", {
      fields: ["tourId", "userId"],
      type: "unique",
      name: "unique_tour_user_review",
    });
  },
  async down(queryInterface) {
    await queryInterface.removeConstraint("Reviews", "unique_tour_user_review");
  },
};