import { Request, Response } from 'express';
import { SkillCoin, CoinTransaction, Reward, RewardRedemption } from '../models';

interface AuthRequest extends Request {
  user?: {
    id: string;
    email: string;
    role: string;
  };
}

export async function getWallet(req: AuthRequest, res: Response): Promise<void> {
  try {
    const wallet = await SkillCoin.findOne({ studentId: req.user?.id });

    if (!wallet) {
      res.status(404).json({ error: 'Wallet not found' });
      return;
    }

    res.json({ wallet });
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch wallet' });
  }
}

export async function addCoins(req: AuthRequest, res: Response): Promise<void> {
  try {
    const { amount, activity, source } = req.body;

    if (!amount || amount <= 0 || !activity) {
      res.status(400).json({ error: 'Invalid coin amount or activity' });
      return;
    }

    let wallet = await SkillCoin.findOne({ studentId: req.user?.id });

    if (!wallet) {
      wallet = new SkillCoin({
        studentId: req.user?.id,
        balance: amount,
      });
    } else {
      wallet.balance += amount;
    }

    await wallet.save();

    // Log transaction
    const transaction = new CoinTransaction({
      studentId: req.user?.id,
      amount,
      type: 'earn',
      activity,
      source: source || 'manual',
      balanceAfter: wallet.balance,
    });

    await transaction.save();

    res.json({
      message: 'Coins added',
      wallet: { balance: wallet.balance },
      transaction,
    });
  } catch (error) {
    res.status(500).json({ error: 'Failed to add coins' });
  }
}

export async function redeemCoins(req: AuthRequest, res: Response): Promise<void> {
  try {
    const { rewardId } = req.body;

    if (!rewardId) {
      res.status(400).json({ error: 'Reward ID required' });
      return;
    }

    const reward = await Reward.findById(rewardId);
    if (!reward) {
      res.status(404).json({ error: 'Reward not found' });
      return;
    }

    const wallet = await SkillCoin.findOne({ studentId: req.user?.id });
    if (!wallet || wallet.balance < reward.costInCoins) {
      res.status(400).json({ error: 'Insufficient coins' });
      return;
    }

    // Deduct coins
    wallet.balance -= reward.costInCoins;
    await wallet.save();

    // Create redemption record
    const redemption = new RewardRedemption({
      studentId: req.user?.id,
      rewardId,
      coinsSpent: reward.costInCoins,
      status: 'pending',
    });

    await redemption.save();

    // Log transaction
    const transaction = new CoinTransaction({
      studentId: req.user?.id,
      amount: reward.costInCoins,
      type: 'redeem',
      activity: `Redeemed: ${reward.title}`,
      balanceAfter: wallet.balance,
    });

    await transaction.save();

    res.json({
      message: 'Reward redeemed',
      wallet: { balance: wallet.balance },
      redemption,
    });
  } catch (error) {
    console.error('Redeem error:', error);
    res.status(500).json({ error: 'Failed to redeem reward' });
  }
}

export async function getTransactions(req: AuthRequest, res: Response): Promise<void> {
  try {
    const { page = 1, limit = 20 } = req.query;
    const skip = (parseInt(String(page)) - 1) * parseInt(String(limit));

    const transactions = await CoinTransaction.find({ studentId: req.user?.id })
      .sort({ createdAt: -1 })
      .skip(skip)
      .limit(parseInt(String(limit)));

    const total = await CoinTransaction.countDocuments({ studentId: req.user?.id });

    res.json({
      transactions,
      pagination: {
        page: parseInt(String(page)),
        limit: parseInt(String(limit)),
        total,
        pages: Math.ceil(total / parseInt(String(limit))),
      },
    });
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch transactions' });
  }
}

export async function getAllRewards(req: Request, res: Response): Promise<void> {
  try {
    const rewards = await Reward.find({ status: 'active' }).sort({ costInCoins: 1 });

    res.json({ rewards });
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch rewards' });
  }
}

export async function getRedemptionHistory(req: AuthRequest, res: Response): Promise<void> {
  try {
    const redemptions = await RewardRedemption.find({ studentId: req.user?.id })
      .populate('rewardId')
      .sort({ redeemedAt: -1 });

    res.json({ redemptions });
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch redemptions' });
  }
}
