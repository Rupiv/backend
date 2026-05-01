import { Request, Response } from 'express';
import { User, Reward, Attendance } from '../models';
import { hashPassword } from '../utils/helpers';

interface AuthRequest extends Request {
  user?: {
    id: string;
    email: string;
    role: string;
  };
}

export async function getAllUsers(req: Request, res: Response): Promise<void> {
  try {
    const { role, status, page = 1, limit = 20 } = req.query;
    const skip = (parseInt(String(page)) - 1) * parseInt(String(limit));

    const query: any = {};
    if (role) query.role = role;
    if (status) query.status = status;

    const users = await User.find(query)
      .select('-password')
      .skip(skip)
      .limit(parseInt(String(limit)))
      .sort({ createdAt: -1 });

    const total = await User.countDocuments(query);

    res.json({
      users,
      pagination: {
        page: parseInt(String(page)),
        limit: parseInt(String(limit)),
        total,
        pages: Math.ceil(total / parseInt(String(limit))),
      },
    });
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch users' });
  }
}

export async function updateUserStatus(req: AuthRequest, res: Response): Promise<void> {
  try {
    const { userId } = req.params;
    const { status } = req.body;

    if (!['active', 'inactive', 'pending'].includes(status)) {
      res.status(400).json({ error: 'Invalid status' });
      return;
    }

    const user = await User.findByIdAndUpdate(userId, { status }, { new: true }).select('-password');

    if (!user) {
      res.status(404).json({ error: 'User not found' });
      return;
    }

    res.json({ message: 'User status updated', user });
  } catch (error) {
    res.status(500).json({ error: 'Failed to update user' });
  }
}

export async function createReward(req: AuthRequest, res: Response): Promise<void> {
  try {
    const { title, description, costInCoins, type, value, quantity } = req.body;

    if (!title || !description || !costInCoins || !type) {
      res.status(400).json({ error: 'Missing required fields' });
      return;
    }

    const reward = new Reward({
      title,
      description,
      costInCoins,
      type,
      value,
      quantity,
    });

    await reward.save();
    res.status(201).json({ message: 'Reward created', reward });
  } catch (error) {
    res.status(500).json({ error: 'Failed to create reward' });
  }
}

export async function updateReward(req: AuthRequest, res: Response): Promise<void> {
  try {
    const { rewardId } = req.params;
    const updateData = req.body;

    const reward = await Reward.findByIdAndUpdate(rewardId, updateData, { new: true });

    if (!reward) {
      res.status(404).json({ error: 'Reward not found' });
      return;
    }

    res.json({ message: 'Reward updated', reward });
  } catch (error) {
    res.status(500).json({ error: 'Failed to update reward' });
  }
}

export async function markAttendance(req: AuthRequest, res: Response): Promise<void> {
  try {
    const { studentId, courseId, status, date } = req.body;

    if (!studentId || !courseId || !status) {
      res.status(400).json({ error: 'Missing required fields' });
      return;
    }

    const attendance = await Attendance.findOneAndUpdate(
      {
        studentId,
        courseId,
        date: new Date(date || Date.now()).toDateString(),
      },
      { status },
      { upsert: true, new: true }
    );

    res.json({ message: 'Attendance marked', attendance });
  } catch (error) {
    res.status(500).json({ error: 'Failed to mark attendance' });
  }
}

export async function getAttendanceReport(req: Request, res: Response): Promise<void> {
  try {
    const { courseId, studentId } = req.query;

    const query: any = {};
    if (courseId) query.courseId = courseId;
    if (studentId) query.studentId = studentId;

    const attendance = await Attendance.find(query)
      .populate('studentId', 'name email')
      .populate('courseId', 'title')
      .sort({ date: -1 });

    res.json({ attendance });
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch attendance' });
  }
}

export async function getAdminStats(req: Request, res: Response): Promise<void> {
  try {
    const { User: UserModel, Course, Enrollment, Test, TestResult } = require('../models');

    const totalUsers = await UserModel.countDocuments();
    const totalStudents = await UserModel.countDocuments({ role: 'student' });
    const totalCourses = await Course.countDocuments({ status: 'active' });
    const totalEnrollments = await Enrollment.countDocuments();
    const totalTests = await Test.countDocuments();
    const totalTestResults = await TestResult.countDocuments();

    res.json({
      stats: {
        totalUsers,
        totalStudents,
        totalCourses,
        totalEnrollments,
        totalTests,
        totalTestResults,
      },
    });
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch stats' });
  }
}
