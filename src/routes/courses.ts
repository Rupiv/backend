import { Router } from 'express';
import { authMiddleware, requireRole } from '../middleware/auth';
import * as courseController from '../controllers/courseController';

const router = Router();

// Admin routes
router.post('/', authMiddleware, requireRole('admin'), courseController.createCourse);
router.put('/:id', authMiddleware, requireRole('admin'), courseController.updateCourse);
router.delete('/:id', authMiddleware, requireRole('admin'), courseController.deleteCourse);

// Public/Student routes
router.get('/', courseController.getAllCourses);
router.get('/:id', courseController.getCourseById);
router.post('/:id/enroll', authMiddleware, requireRole('student'), courseController.enrollCourse);

// Student routes
router.get('/student/enrollments', authMiddleware, requireRole('student'), courseController.getStudentEnrollments);

// Mentor routes
router.post('/:id/add-mentor', authMiddleware, requireRole('admin'), courseController.addMentorToCourse);

export default router;
