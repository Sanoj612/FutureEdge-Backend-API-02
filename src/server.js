import dotenv from 'dotenv';
dotenv.config();

import app from './setup/app.js';
import { sequelize } from './setup/db.js';

const PORT = process.env.PORT || 4000;

async function start() {
  try {
    await sequelize.authenticate();
    console.log('DB connection has been established successfully.');
    // In dev, sync with alter to keep schema up to date; in prod, use migrations
    if (process.env.NODE_ENV !== 'production') {
      await sequelize.sync({ alter: true });
      console.log('Sequelize models synced (alter).');
    }
    app.listen(PORT, () => console.log(`API running on http://localhost:${PORT}`));
  } catch (err) {
    console.error('Unable to start server:', err);
    process.exit(1);
  }
}

start();
