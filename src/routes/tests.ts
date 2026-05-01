import { Router } from 'express';
import { authMiddleware, requireRole } from '../middleware/auth';
import * as testController from '../controllers/testController';

const router = Router();

// Admin routes
router.post('/', authMiddleware, requireRole('admin'), testController.createTest);

// Public/Student routes
router.get('/course/:courseId', testController.getTestsByCourse);
router.get('/:id', testController.getTestById);

// Student routes
router.post('/:id/submit', authMiddleware, requireRole('student'), testController.submitTest);
router.get('/student/results', authMiddleware, requireRole('student'), testController.getTestResults);

// Leaderboard (public)
router.get('/leaderboard', testController.getLeaderboard);

export default router;
