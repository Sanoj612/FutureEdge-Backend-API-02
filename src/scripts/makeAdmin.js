import dotenv from 'dotenv';
dotenv.config();
import { User } from '../models/index.js';

async function run() {
  const email = process.argv[2];
  if (!email) {
    console.error('Usage: npm run make-admin -- <email>');
    process.exit(1);
  }
  try {
    const user = await User.findOne({ where: { email } });
    if (!user) {
      console.error('User not found:', email);
      process.exit(1);
    }
    user.role = 'admin';
    user.status = 'active';
    await user.save();
    console.log('Promoted to admin:', user.id, user.email);
    process.exit(0);
  } catch (e) {
    console.error(e);
    process.exit(1);
  }
}
run();

