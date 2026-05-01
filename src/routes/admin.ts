import { Router } from 'express';
import { authMiddleware, requireRole, adminOnly } from '../middleware/auth';
import * as assignmentController from '../controllers/assignmentController';
import * as adminController from '../controllers/adminController';

const router = Router();

// Assignment routes
router.post('/assignments', authMiddleware, requireRole('admin'), assignmentController.createAssignment);
router.get('/assignments/course/:courseId', assignmentController.getAssignmentsByCourse);
router.post('/assignments/submit', authMiddleware, requireRole('student'), assignmentController.submitAssignment);
router.get('/assignments/my-submissions', authMiddleware, requireRole('student'), assignmentController.getMySubmissions);
router.post('/assignments/submissions/:submissionId/grade', authMiddleware, requireRole('trainer', 'mentor'), assignmentController.gradeSubmission);

// Admin routes
router.get('/users', authMiddleware, adminOnly, adminController.getAllUsers);
router.put('/users/:userId/status', authMiddleware, adminOnly, adminController.updateUserStatus);

// Rewards
router.post('/rewards', authMiddleware, adminOnly, adminController.createReward);
router.put('/rewards/:rewardId', authMiddleware, adminOnly, adminController.updateReward);

// Attendance
router.post('/attendance', authMiddleware, adminOnly, adminController.markAttendance);
router.get('/attendance', authMiddleware, adminOnly, adminController.getAttendanceReport);

// Stats
router.get('/stats', authMiddleware, adminOnly, adminController.getAdminStats);

export default router;
