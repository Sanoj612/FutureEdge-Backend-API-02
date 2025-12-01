import { DataTypes, Model } from 'sequelize';
import { sequelize } from '../setup/db.js';

export class ParsedProfile extends Model {}

ParsedProfile.init(
  {
    id: { type: DataTypes.INTEGER, autoIncrement: true, primaryKey: true },
    userId: { type: DataTypes.INTEGER, allowNull: false },
    skills: { type: DataTypes.JSON, allowNull: true },
    experienceYears: { type: DataTypes.INTEGER, allowNull: true },
    jobTitles: { type: DataTypes.JSON, allowNull: true }
  },
  { sequelize, modelName: 'ParsedProfile', tableName: 'parsed_profiles' }
);
