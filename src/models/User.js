import { DataTypes, Model } from 'sequelize';
import { sequelize } from '../setup/db.js';

export class User extends Model {}

User.init(
  {
    id: { type: DataTypes.INTEGER, autoIncrement: true, primaryKey: true },
    name: { type: DataTypes.STRING, allowNull: false },
    email: { type: DataTypes.STRING, allowNull: false, unique: true, validate: { isEmail: true } },
    passwordHash: { type: DataTypes.STRING, allowNull: false },
    role: { type: DataTypes.ENUM('jobseeker', 'employer', 'trainer', 'admin'), allowNull: false, defaultValue: 'jobseeker' },
    status: { type: DataTypes.ENUM('active', 'blocked'), allowNull: false, defaultValue: 'active' },
    resumePath: { type: DataTypes.STRING },
    profile: { type: DataTypes.JSON, allowNull: true } // personal info, skills, experience, education, preferences
  },
  { sequelize, modelName: 'User', tableName: 'users' }
);
