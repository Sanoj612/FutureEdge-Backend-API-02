import dotenv from 'dotenv';
dotenv.config();
import bcrypt from 'bcryptjs';
import { User } from '../models/index.js';

async function run() {
  const name = process.env.ADMIN_NAME || 'Administrator';
  const email = process.env.ADMIN_EMAIL;
  const password = process.env.ADMIN_PASSWORD;
  if (!email || !password) {
    console.error('Set ADMIN_EMAIL and ADMIN_PASSWORD in .env to seed an admin.');
    process.exit(1);
  }
  try {
    let user = await User.findOne({ where: { email } });
    if (user) {
      user.role = 'admin';
      user.status = 'active';
      await user.save();
      console.log('Existing user promoted to admin:', email);
    } else {
      const passwordHash = await bcrypt.hash(password, 10);
      user = await User.create({ name, email, passwordHash, role: 'admin', status: 'active' });
      console.log('Admin user created:', email);
    }
    process.exit(0);
  } catch (e) {
    console.error(e);
    process.exit(1);
  }
}
run();

