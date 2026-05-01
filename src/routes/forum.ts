import { Router } from 'express';
import { authMiddleware, requireRole } from '../middleware/auth';
import * as forumController from '../controllers/forumController';

const router = Router();

// Forum Threads
router.post('/threads', authMiddleware, requireRole('student'), forumController.createThread);
router.get('/threads', forumController.getAllThreads);
router.get('/threads/:id', forumController.getThreadById);
router.post('/threads/:threadId/reply', authMiddleware, requireRole('student'), forumController.addReplyToThread);

// Doubts
router.post('/doubts', authMiddleware, requireRole('student'), forumController.raiseDoubt);
router.get('/doubts', authMiddleware, requireRole('student'), forumController.getMyDoubts);
router.post('/doubts/:doubtId/reply', authMiddleware, requireRole('trainer', 'mentor'), forumController.replyDoubt);
router.get('/doubts/unresolved', authMiddleware, requireRole('admin', 'trainer', 'mentor'), forumController.getUnresolvedDoubts);

export default router;
