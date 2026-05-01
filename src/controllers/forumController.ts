import { Request, Response } from 'express';
import { ForumThread, Doubt } from '../models';

interface AuthRequest extends Request {
  user?: {
    id: string;
    email: string;
    role: string;
  };
}

// FORUM THREADS
export async function createThread(req: AuthRequest, res: Response): Promise<void> {
  try {
    const { title, content, category } = req.body;

    if (!title || !content || !category) {
      res.status(400).json({ error: 'Missing required fields' });
      return;
    }

    const thread = new ForumThread({
      title,
      content,
      category,
      createdBy: req.user?.id,
    });

    await thread.save();
    res.status(201).json({ message: 'Thread created', thread });
  } catch (error) {
    res.status(500).json({ error: 'Failed to create thread' });
  }
}

export async function getAllThreads(req: Request, res: Response): Promise<void> {
  try {
    const { category, page = 1, limit = 10 } = req.query;
    const skip = (parseInt(String(page)) - 1) * parseInt(String(limit));

    const query: any = { status: 'active' };
    if (category) query.category = category;

    const threads = await ForumThread.find(query)
      .skip(skip)
      .limit(parseInt(String(limit)))
      .populate('createdBy', 'name email')
      .sort({ updatedAt: -1 });

    const total = await ForumThread.countDocuments(query);

    res.json({
      threads,
      pagination: {
        page: parseInt(String(page)),
        limit: parseInt(String(limit)),
        total,
        pages: Math.ceil(total / parseInt(String(limit))),
      },
    });
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch threads' });
  }
}

export async function getThreadById(req: Request, res: Response): Promise<void> {
  try {
    const thread = await ForumThread.findByIdAndUpdate(
      req.params.id,
      { $inc: { viewCount: 1 } },
      { new: true }
    ).populate('createdBy', 'name email');

    if (!thread) {
      res.status(404).json({ error: 'Thread not found' });
      return;
    }

    res.json({ thread });
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch thread' });
  }
}

export async function addReplyToThread(req: AuthRequest, res: Response): Promise<void> {
  try {
    const { threadId } = req.params;
    const { content } = req.body;

    if (!content) {
      res.status(400).json({ error: 'Content required' });
      return;
    }

    const thread = await ForumThread.findByIdAndUpdate(
      threadId,
      {
        $push: {
          replies: {
            userId: req.user?.id,
            content,
          },
        },
        $inc: { replyCount: 1 },
      },
      { new: true }
    );

    if (!thread) {
      res.status(404).json({ error: 'Thread not found' });
      return;
    }

    res.json({ message: 'Reply added', thread });
  } catch (error) {
    res.status(500).json({ error: 'Failed to add reply' });
  }
}

// DOUBTS
export async function raiseDoubt(req: AuthRequest, res: Response): Promise<void> {
  try {
    const { courseId, topic, question, priority = 'medium', assignmentId } = req.body;

    if (!courseId || !topic || !question) {
      res.status(400).json({ error: 'Missing required fields' });
      return;
    }

    const doubt = new Doubt({
      studentId: req.user?.id,
      courseId,
      assignmentId,
      topic,
      question,
      priority,
    });

    await doubt.save();
    res.status(201).json({ message: 'Doubt raised', doubt });
  } catch (error) {
    res.status(500).json({ error: 'Failed to raise doubt' });
  }
}

export async function getMyDoubts(req: AuthRequest, res: Response): Promise<void> {
  try {
    const doubts = await Doubt.find({ studentId: req.user?.id })
      .populate('courseId', 'title')
      .populate('assignedTo', 'name email')
      .sort({ createdAt: -1 });

    res.json({ doubts });
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch doubts' });
  }
}

export async function replyDoubt(req: AuthRequest, res: Response): Promise<void> {
  try {
    const { doubtId } = req.params;
    const { reply } = req.body;

    if (!reply) {
      res.status(400).json({ error: 'Reply required' });
      return;
    }

    const doubt = await Doubt.findByIdAndUpdate(
      doubtId,
      {
        reply,
        status: 'resolved',
        assignedTo: req.user?.id,
      },
      { new: true }
    );

    if (!doubt) {
      res.status(404).json({ error: 'Doubt not found' });
      return;
    }

    res.json({ message: 'Reply added', doubt });
  } catch (error) {
    res.status(500).json({ error: 'Failed to reply' });
  }
}

export async function getUnresolvedDoubts(req: Request, res: Response): Promise<void> {
  try {
    const doubts = await Doubt.find({ status: { $in: ['open', 'in_progress'] } })
      .populate('studentId', 'name email')
      .populate('courseId', 'title')
      .sort({ priority: 1, createdAt: 1 });

    res.json({ doubts });
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch doubts' });
  }
}
