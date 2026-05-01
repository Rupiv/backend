import { Request, Response } from 'express';
import { Assignment, AssignmentSubmission } from '../models';

interface AuthRequest extends Request {
  user?: {
    id: string;
    email: string;
    role: string;
  };
}

export async function createAssignment(req: AuthRequest, res: Response): Promise<void> {
  try {
    const { courseId, title, description, maxMarks, dueDate } = req.body;

    if (!courseId || !title || !description || !dueDate) {
      res.status(400).json({ error: 'Missing required fields' });
      return;
    }

    const assignment = new Assignment({
      courseId,
      title,
      description,
      maxMarks: maxMarks || 100,
      dueDate: new Date(dueDate),
      createdBy: req.user?.id,
    });

    await assignment.save();
    res.status(201).json({ message: 'Assignment created', assignment });
  } catch (error) {
    res.status(500).json({ error: 'Failed to create assignment' });
  }
}

export async function getAssignmentsByCourse(req: Request, res: Response): Promise<void> {
  try {
    const { courseId } = req.params;

    const assignments = await Assignment.find({ courseId, status: 'active' })
      .populate('createdBy', 'name email')
      .sort({ dueDate: 1 });

    res.json({ assignments });
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch assignments' });
  }
}

export async function submitAssignment(req: AuthRequest, res: Response): Promise<void> {
  try {
    const { assignmentId, fileUrl } = req.body;

    if (!assignmentId || !fileUrl) {
      res.status(400).json({ error: 'Missing required fields' });
      return;
    }

    const assignment = await Assignment.findById(assignmentId);
    if (!assignment) {
      res.status(404).json({ error: 'Assignment not found' });
      return;
    }

    const existing = await AssignmentSubmission.findOne({
      assignmentId,
      studentId: req.user?.id,
    });

    if (existing) {
      res.status(409).json({ error: 'Already submitted' });
      return;
    }

    const submission = new AssignmentSubmission({
      assignmentId,
      studentId: req.user?.id,
      fileUrl,
      status: 'submitted',
    });

    await submission.save();
    res.status(201).json({ message: 'Assignment submitted', submission });
  } catch (error) {
    res.status(500).json({ error: 'Failed to submit assignment' });
  }
}

export async function getMySubmissions(req: AuthRequest, res: Response): Promise<void> {
  try {
    const submissions = await AssignmentSubmission.find({ studentId: req.user?.id })
      .populate('assignmentId')
      .sort({ submittedAt: -1 });

    res.json({ submissions });
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch submissions' });
  }
}

export async function gradeSubmission(req: AuthRequest, res: Response): Promise<void> {
  try {
    const { submissionId } = req.params;
    const { marks, feedback } = req.body;

    if (marks === undefined || !feedback) {
      res.status(400).json({ error: 'Marks and feedback required' });
      return;
    }

    const submission = await AssignmentSubmission.findByIdAndUpdate(
      submissionId,
      {
        marks,
        feedback,
        status: 'graded',
      },
      { new: true }
    );

    if (!submission) {
      res.status(404).json({ error: 'Submission not found' });
      return;
    }

    res.json({ message: 'Submission graded', submission });
  } catch (error) {
    res.status(500).json({ error: 'Failed to grade submission' });
  }
}
