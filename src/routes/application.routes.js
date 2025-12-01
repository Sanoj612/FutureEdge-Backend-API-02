import { Router } from 'express';
import { authenticate, authorize } from '../middleware/auth.js';
import { applyToJob, listMyApplications, updateStatus } from '../controllers/application.controller.js';

const router = Router();

router.post('/', authenticate, authorize('jobseeker'), applyToJob);
router.get('/me', authenticate, authorize('jobseeker'), listMyApplications);
router.put('/:id/status', authenticate, authorize('employer'), updateStatus);

export default router;

