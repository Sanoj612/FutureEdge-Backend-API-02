import { DataTypes, Model } from 'sequelize';
import { sequelize } from '../setup/db.js';

export class MentorshipSlot extends Model {}

MentorshipSlot.init(
  {
    id: { type: DataTypes.INTEGER, autoIncrement: true, primaryKey: true },
    trainerId: { type: DataTypes.INTEGER, allowNull: false },
    timeSlot: { type: DataTypes.DATE, allowNull: false },
    isBooked: { type: DataTypes.BOOLEAN, allowNull: false, defaultValue: false },
    bookedByUserId: { type: DataTypes.INTEGER, allowNull: true }
  },
  { sequelize, modelName: 'MentorshipSlot', tableName: 'mentorship_slots' }
);
