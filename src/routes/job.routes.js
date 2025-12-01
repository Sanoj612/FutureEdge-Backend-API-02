import { Router } from 'express';
import { authenticate, authorize } from '../middleware/auth.js';
import { listJobs, getJob, createJob, updateJob, deleteJob, listMyJobs, listApplicationsForJob } from '../controllers/job.controller.js';

const router = Router();

router.get('/', listJobs);
router.get('/me/mine', authenticate, authorize('employer'), listMyJobs);
router.get('/:id', getJob);
router.post('/', authenticate, authorize('employer'), createJob);
router.put('/:id', authenticate, authorize('employer'), updateJob);
router.delete('/:id', authenticate, authorize('employer'), deleteJob);
router.get('/:id/applications', authenticate, authorize('employer'), listApplicationsForJob);

export default router;
