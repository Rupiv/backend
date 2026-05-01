import { Router } from 'express';
import { authMiddleware, requireRole } from '../middleware/auth';
import * as placementController from '../controllers/placementController';

const router = Router();

// INTERNSHIPS
router.post('/internships', authMiddleware, requireRole('admin'), placementController.createInternship);
router.get('/internships', placementController.getAllInternships);
router.post('/internships/apply', authMiddleware, requireRole('student'), placementController.applyInternship);
router.get('/internships/my-applications', authMiddleware, requireRole('student'), placementController.getMyInternshipApplications);

// PLACEMENTS
router.post('/placements', authMiddleware, requireRole('admin'), placementController.createPlacement);
router.get('/placements', placementController.getAllPlacements);
router.post('/placements/apply', authMiddleware, requireRole('student'), placementController.applyPlacement);
router.get('/placements/my-applications', authMiddleware, requireRole('student'), placementController.getMyPlacementApplications);

export default router;
