import { DataTypes } from "sequelize";

export async function up(queryInterface, Sequelize) {
  await queryInterface.createTable("Statuses", {
    id: {
      type: Sequelize.INTEGER,
      autoIncrement: true,
      primaryKey: true,
    },
    description: {
      type: Sequelize.STRING,
      allowNull: false,
    },
    indicator: {
      type: Sequelize.STRING,
      allowNull: false,
    },
    componentStatuses: {
      type: Sequelize.STRING(2000),
      allowNull: false,
    },
    incidents: {
      type: Sequelize.STRING(2000),
      allowNull: false,
    },
    maintenances: {
      type: Sequelize.STRING(2000),
      allowNull: false,
    },
    createdAt: {
      type: Sequelize.DATE,
      allowNull: false,
    },
    updatedAt: {
      type: Sequelize.DATE,
      allowNull: false,
    },
  });

  await queryInterface.addIndex("Statuses", ["createdAt"]);
}

export async function down(queryInterface, Sequelize) {
  await queryInterface.dropTable("Statuses");
}
