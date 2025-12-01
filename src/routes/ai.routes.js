import { Router } from 'express';
import { authenticate, authorize } from '../middleware/auth.js';
import { upload } from '../middleware/upload.js';
import { parseResume, recommendJobs } from '../controllers/ai.controller.js';

const router = Router();

router.post('/parse-resume', authenticate, authorize('jobseeker'), upload.single('resume'), parseResume);
router.get('/recommend-jobs', authenticate, authorize('jobseeker'), recommendJobs);

export default router;

