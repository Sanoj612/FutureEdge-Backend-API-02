import { Router } from 'express';
import { authenticate, authorize } from '../middleware/auth.js';
import { listUsers, listJobs, listApplications, listCourses, setUserStatus, removeJob, analytics } from '../controllers/admin.controller.js';

const router = Router();

router.use(authenticate, authorize('admin'));

router.get('/users', listUsers);
router.put('/users/:id/status', setUserStatus);
router.get('/jobs', listJobs);
router.delete('/jobs/:id', removeJob);
router.get('/applications', listApplications);
router.get('/courses', listCourses);
router.get('/analytics', analytics);

export default router;

