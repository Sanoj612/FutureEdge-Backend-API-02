import express from 'express';
import cors from 'cors';
import path from 'path';
import { fileURLToPath } from 'url';
import dotenv from 'dotenv';
dotenv.config();

import authRoutes from '../routes/auth.routes.js';
import userRoutes from '../routes/user.routes.js';
import jobRoutes from '../routes/job.routes.js';
import applicationRoutes from '../routes/application.routes.js';
import courseRoutes from '../routes/course.routes.js';
import adminRoutes from '../routes/admin.routes.js';
import aiRoutes from '../routes/ai.routes.js';

const app = express();
app.use(cors());
app.use(express.json({ limit: '2mb' }));
app.use(express.urlencoded({ extended: true }));

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const uploadDir = process.env.UPLOAD_DIR || 'uploads';
app.use('/uploads', express.static(path.join(__dirname, '../../', uploadDir)));

app.get('/api/health', (req, res) => res.json({ status: 'ok' }));

app.use('/api/auth', authRoutes);
app.use('/api/users', userRoutes);
app.use('/api/jobs', jobRoutes);
app.use('/api/applications', applicationRoutes);
app.use('/api/courses', courseRoutes);
app.use('/api/admin', adminRoutes);
app.use('/api/ai', aiRoutes);

export default app;

