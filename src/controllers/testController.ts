import { Request, Response } from 'express';
import { Test, TestResult } from '../models';
import { calculateCoinsForTest } from '../utils/helpers';

interface AuthRequest extends Request {
  user?: {
    id: string;
    email: string;
    role: string;
  };
}

export async function createTest(req: AuthRequest, res: Response): Promise<void> {
  try {
    const { courseId, title, subject, duration, totalMarks, passingMarks, questions } = req.body;

    if (!courseId || !title || !subject || !duration) {
      res.status(400).json({ error: 'Missing required fields' });
      return;
    }

    const test = new Test({
      courseId,
      title,
      subject,
      duration,
      totalMarks: totalMarks || 100,
      passingMarks: passingMarks || 40,
      questions: questions || [],
      createdBy: req.user?.id,
    });

    await test.save();
    res.status(201).json({ message: 'Test created', test });
  } catch (error) {
    res.status(500).json({ error: 'Failed to create test' });
  }
}

export async function getTestsByCourse(req: Request, res: Response): Promise<void> {
  try {
    const { courseId } = req.params;

    const tests = await Test.find({ courseId, status: 'active' }).select('-questions');

    res.json({ tests });
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch tests' });
  }
}

export async function getTestById(req: Request, res: Response): Promise<void> {
  try {
    const test = await Test.findById(req.params.id);

    if (!test) {
      res.status(404).json({ error: 'Test not found' });
      return;
    }

    res.json({ test });
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch test' });
  }
}

export async function submitTest(req: AuthRequest, res: Response): Promise<void> {
  try {
    const { testId, answers, timeSpent } = req.body;

    if (!testId || !answers || !timeSpent) {
      res.status(400).json({ error: 'Missing required fields' });
      return;
    }

    const test = await Test.findById(testId);
    if (!test) {
      res.status(404).json({ error: 'Test not found' });
      return;
    }

    // Calculate score
    let correctAnswers = 0;
    answers.forEach((answer: { questionId: string; selectedOption: number }, index: number) => {
      if (test.questions[index] && test.questions[index].correctAnswer === answer.selectedOption) {
        correctAnswers++;
      }
    });

    const score = (correctAnswers / test.questions.length) * test.totalMarks;
    const passed = score >= test.passingMarks;
    const coinsEarned = calculateCoinsForTest(score, test.totalMarks, timeSpent);

    const result = new TestResult({
      testId,
      studentId: req.user?.id,
      score,
      maxScore: test.totalMarks,
      correctAnswers,
      totalQuestions: test.questions.length,
      passed,
      duration: timeSpent,
      coinsEarned,
    });

    await result.save();

    res.status(201).json({
      message: 'Test submitted',
      result: {
        score,
        maxScore: test.totalMarks,
        passed,
        correctAnswers,
        totalQuestions: test.questions.length,
        coinsEarned,
      },
    });
  } catch (error) {
    console.error('Error submitting test:', error);
    res.status(500).json({ error: 'Failed to submit test' });
  }
}

export async function getTestResults(req: AuthRequest, res: Response): Promise<void> {
  try {
    const results = await TestResult.find({ studentId: req.user?.id })
      .populate('testId', 'title subject')
      .sort({ completedAt: -1 });

    res.json({ results });
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch results' });
  }
}

export async function getLeaderboard(req: Request, res: Response): Promise<void> {
  try {
    const { courseId, limit = 10 } = req.query;

    const leaderboard = await TestResult.aggregate([
      ...(courseId ? [{ $lookup: { from: 'tests', localField: 'testId', foreignField: '_id', as: 'test' } },
        { $match: { 'test.courseId': courseId } }] : []),
      { $group: { _id: '$studentId', totalPoints: { $sum: '$coinsEarned' }, testsCompleted: { $sum: 1 } } },
      { $sort: { totalPoints: -1 } },
      { $limit: parseInt(String(limit)) },
      { $lookup: { from: 'users', localField: '_id', foreignField: '_id', as: 'student' } },
      { $unwind: '$student' },
      { $project: { 'student.password': 0 } },
    ]);

    res.json({ leaderboard });
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch leaderboard' });
  }
}
