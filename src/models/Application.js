import { DataTypes, Model } from 'sequelize';
import { sequelize } from '../setup/db.js';

export class Application extends Model {}

Application.init(
  {
    id: { type: DataTypes.INTEGER, autoIncrement: true, primaryKey: true },
    userId: { type: DataTypes.INTEGER, allowNull: false },
    jobId: { type: DataTypes.INTEGER, allowNull: false },
    status: { type: DataTypes.ENUM('Applied', 'Shortlisted', 'Rejected', 'Hired'), allowNull: false, defaultValue: 'Applied' }
  },
  { sequelize, modelName: 'Application', tableName: 'applications' }
);
