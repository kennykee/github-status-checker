import { DataTypes } from "sequelize";
import sequelize from "../config/database.js";

const Status = sequelize.define(
  "Status",
  {
    description: DataTypes.STRING,
    indicator: DataTypes.STRING,
    componentStatuses: DataTypes.STRING(2000),
    incidents: DataTypes.STRING(2000),
    maintenances: DataTypes.STRING(2000),
  },
  {
    tableName: "Statuses",
    timestamps: true,
  }
);

export default Status;
