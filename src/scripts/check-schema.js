import dotenv from 'dotenv';
dotenv.config();

import { sequelize } from '../models/index.js';

async function run() {
  try {
    const qi = sequelize.getQueryInterface();
    const dbName = process.env.DB_NAME;
    console.log(`Inspecting schema in database: ${dbName}`);

    // Describe users table
    const users = await qi.describeTable('users');
    if (!users || !users.id) {
      console.log("Table 'users' not found or no 'id' column present.");
    } else {
      console.log("users.id =>", users.id);
      try {
        const [rows] = await sequelize.query(
          `SELECT COLUMN_TYPE, COLUMN_KEY, EXTRA FROM INFORMATION_SCHEMA.COLUMNS WHERE TABLE_SCHEMA = ? AND TABLE_NAME = 'users' AND COLUMN_NAME = 'id'`,
          { replacements: [dbName] }
        );
        console.log('INFORMATION_SCHEMA users.id =>', rows[0]);
      } catch (e) {
        console.log('Failed to query INFORMATION_SCHEMA for users.id', e.message);
      }
    }

    // Show foreign keys referencing users.id
    try {
      const [refs] = await sequelize.query(
        `SELECT CONSTRAINT_NAME, TABLE_NAME, COLUMN_NAME, REFERENCED_TABLE_NAME, REFERENCED_COLUMN_NAME
         FROM INFORMATION_SCHEMA.KEY_COLUMN_USAGE
         WHERE TABLE_SCHEMA = ? AND REFERENCED_TABLE_NAME = 'users' AND REFERENCED_COLUMN_NAME = 'id'`,
        { replacements: [dbName] }
      );
      console.log('FKs referencing users.id =>', refs);
    } catch (e) {
      console.log('Failed to enumerate foreign keys', e.message);
    }

    // Try to see if parsed_profiles exists
    try {
      const parsed = await qi.describeTable('parsed_profiles');
      console.log("parsed_profiles.userId =>", parsed.userId || 'N/A');
    } catch (e) {
      console.log("Table 'parsed_profiles' does not exist yet (expected during first sync).\n");
    }

    await sequelize.close();
    process.exit(0);
  } catch (e) {
    console.error(e);
    process.exit(1);
  }
}

run();
