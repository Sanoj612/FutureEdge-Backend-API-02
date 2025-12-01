import dotenv from 'dotenv';
dotenv.config();

import { sequelize } from '../models/index.js';

async function run() {
  try {
    console.log('Altering users.id to INT UNSIGNED ...');
    await sequelize.query('ALTER TABLE `users` MODIFY COLUMN `id` INT UNSIGNED NOT NULL AUTO_INCREMENT;');
    console.log('Done.');
    await sequelize.close();
    process.exit(0);
  } catch (e) {
    console.error('Failed to alter users.id:', e);
    process.exit(1);
  }
}

run();

