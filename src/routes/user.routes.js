import { Router } from 'express';
import { authenticate } from '../middleware/auth.js';
import { upload } from '../middleware/upload.js';
import { me, updateProfile, uploadResume } from '../controllers/user.controller.js';

const router = Router();

router.get('/me', authenticate, me);
router.put('/me', authenticate, updateProfile);
router.post('/me/resume', authenticate, upload.single('resume'), uploadResume);

export default router;

