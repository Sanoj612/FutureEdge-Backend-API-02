import { DataTypes, Model } from 'sequelize';
import { sequelize } from '../setup/db.js';

export class Enrollment extends Model {}

Enrollment.init(
  {
    id: { type: DataTypes.INTEGER, autoIncrement: true, primaryKey: true },
    userId: { type: DataTypes.INTEGER, allowNull: false },
    courseId: { type: DataTypes.INTEGER, allowNull: false }
  },
  { sequelize, modelName: 'Enrollment', tableName: 'enrollments' }
);
