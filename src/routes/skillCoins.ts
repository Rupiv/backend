import { Router } from 'express';
import { authMiddleware, requireRole } from '../middleware/auth';
import * as skillCoinController from '../controllers/skillCoinController';

const router = Router();

// Student routes
router.get('/wallet', authMiddleware, requireRole('student'), skillCoinController.getWallet);
router.post('/add', authMiddleware, requireRole('admin'), skillCoinController.addCoins);
router.post('/redeem', authMiddleware, requireRole('student'), skillCoinController.redeemCoins);
router.get('/transactions', authMiddleware, requireRole('student'), skillCoinController.getTransactions);

// Rewards
router.get('/rewards', skillCoinController.getAllRewards);
router.get('/redemptions', authMiddleware, requireRole('student'), skillCoinController.getRedemptionHistory);

export default router;
