import { Router } from 'express';
import { authenticate, authorize } from '../middleware/auth.js';
import { listCourses, createCourse, updateCourse, deleteCourse, enroll, myEnrollments, listSlots, createSlot, bookSlot } from '../controllers/course.controller.js';

const router = Router();

router.get('/', listCourses);
router.post('/', authenticate, authorize('trainer'), createCourse);
router.put('/:id', authenticate, authorize('trainer'), updateCourse);
router.delete('/:id', authenticate, authorize('trainer'), deleteCourse);

// Put static prefixes before parameterized routes
router.get('/mentorship/slots', listSlots);
router.post('/mentorship/slots', authenticate, authorize('trainer'), createSlot);
router.post('/mentorship/slots/:id/book', authenticate, authorize('jobseeker'), bookSlot);

router.get('/me/enrollments', authenticate, authorize('jobseeker'), myEnrollments);
router.post('/:id/enroll', authenticate, authorize('jobseeker'), enroll);

export default router;
