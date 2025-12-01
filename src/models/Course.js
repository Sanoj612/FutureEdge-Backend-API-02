import { DataTypes, Model } from 'sequelize';
import { sequelize } from '../setup/db.js';

export class Course extends Model {}

Course.init(
  {
    id: { type: DataTypes.INTEGER, autoIncrement: true, primaryKey: true },
    trainerId: { type: DataTypes.INTEGER, allowNull: false },
    title: { type: DataTypes.STRING, allowNull: false },
    description: { type: DataTypes.TEXT, allowNull: true },
    skillTags: { type: DataTypes.JSON, allowNull: true },
    level: { type: DataTypes.STRING, allowNull: true },
    content: { type: DataTypes.TEXT, allowNull: true },
    materials: { type: DataTypes.JSON, allowNull: true }
  },
  { sequelize, modelName: 'Course', tableName: 'courses' }
);
