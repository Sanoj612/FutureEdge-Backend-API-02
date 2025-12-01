import dotenv from 'dotenv';
dotenv.config();
import { sequelize } from '../models/index.js';

async function run() {
  try {
    await sequelize.sync({ alter: true });
    console.log('Synced');
    process.exit(0);
  } catch (e) {
    console.error(e);
    process.exit(1);
  }
}
run();

