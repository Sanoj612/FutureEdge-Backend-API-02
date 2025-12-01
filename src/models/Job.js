import { DataTypes, Model } from 'sequelize';
import { sequelize } from '../setup/db.js';

export class Job extends Model {}

Job.init(
  {
    id: { type: DataTypes.INTEGER, autoIncrement: true, primaryKey: true },
    employerId: { type: DataTypes.INTEGER, allowNull: false },
    title: { type: DataTypes.STRING, allowNull: false },
    description: { type: DataTypes.TEXT, allowNull: false },
    requiredSkills: { type: DataTypes.JSON, allowNull: true },
    experienceLevel: { type: DataTypes.STRING, allowNull: true },
    salaryMin: { type: DataTypes.INTEGER, allowNull: true },
    salaryMax: { type: DataTypes.INTEGER, allowNull: true },
    location: { type: DataTypes.STRING, allowNull: true },
    jobType: { type: DataTypes.STRING, allowNull: true },
    views: { type: DataTypes.INTEGER.UNSIGNED, defaultValue: 0 }
  },
  { sequelize, modelName: 'Job', tableName: 'jobs' }
);
