import { Request, Response } from 'express';
import { Course, Enrollment, User } from '../models';
import { getPaginationParams } from '../utils/helpers';

interface AuthRequest extends Request {
  user?: {
    id: string;
    email: string;
    role: string;
  };
}

export async function createCourse(req: AuthRequest, res: Response): Promise<void> {
  try {
    const { title, description, sector, mode, duration, fee, nsqfLevel } = req.body;

    if (!title || !description || !sector || !duration) {
      res.status(400).json({ error: 'Missing required fields' });
      return;
    }

    const course = new Course({
      title,
      description,
      sector,
      mode: mode || 'Online',
      duration,
      fee: fee || 0,
      nsqfLevel,
      createdBy: req.user?.id,
    });

    await course.save();
    res.status(201).json({ message: 'Course created', course });
  } catch (error: any) {
    if (error.code === 11000) {
      res.status(409).json({ error: 'Course with this title already exists' });
      return;
    }
    res.status(500).json({ error: 'Failed to create course' });
  }
}

export async function getAllCourses(req: Request, res: Response): Promise<void> {
  try {
    const { page, limit, sector } = req.query;
    const { skip, limit: l } = getPaginationParams(page, limit);

    const query: any = { status: 'active' };
    if (sector) query.sector = sector;

    const courses = await Course.find(query)
      .skip(skip)
      .limit(l)
      .populate('mentors', 'name specialization')
      .populate('createdBy', 'name email');

    const total = await Course.countDocuments(query);

    res.json({
      courses,
      pagination: {
        page: parseInt(String(page || 1)),
        limit: l,
        total,
        pages: Math.ceil(total / l),
      },
    });
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch courses' });
  }
}

export async function getCourseById(req: Request, res: Response): Promise<void> {
  try {
    const course = await Course.findById(req.params.id)
      .populate('mentors', 'name email specialization')
      .populate('createdBy', 'name email');

    if (!course) {
      res.status(404).json({ error: 'Course not found' });
      return;
    }

    res.json({ course });
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch course' });
  }
}

export async function updateCourse(req: AuthRequest, res: Response): Promise<void> {
  try {
    const course = await Course.findById(req.params.id);

    if (!course) {
      res.status(404).json({ error: 'Course not found' });
      return;
    }

    if (course.createdBy.toString() !== req.user?.id) {
      res.status(403).json({ error: 'Unauthorized' });
      return;
    }

    Object.assign(course, req.body);
    await course.save();

    res.json({ message: 'Course updated', course });
  } catch (error) {
    res.status(500).json({ error: 'Failed to update course' });
  }
}

export async function deleteCourse(req: AuthRequest, res: Response): Promise<void> {
  try {
    const course = await Course.findById(req.params.id);

    if (!course) {
      res.status(404).json({ error: 'Course not found' });
      return;
    }

    if (course.createdBy.toString() !== req.user?.id) {
      res.status(403).json({ error: 'Unauthorized' });
      return;
    }

    await Course.deleteOne({ _id: req.params.id });
    res.json({ message: 'Course deleted' });
  } catch (error) {
    res.status(500).json({ error: 'Failed to delete course' });
  }
}

export async function enrollCourse(req: AuthRequest, res: Response): Promise<void> {
  try {
    const { courseId } = req.body;

    if (!courseId) {
      res.status(400).json({ error: 'Course ID required' });
      return;
    }

    const course = await Course.findById(courseId);
    if (!course) {
      res.status(404).json({ error: 'Course not found' });
      return;
    }

    // Check if already enrolled
    const existing = await Enrollment.findOne({
      studentId: req.user?.id,
      courseId,
    });

    if (existing) {
      res.status(409).json({ error: 'Already enrolled in this course' });
      return;
    }

    const enrollment = new Enrollment({
      studentId: req.user?.id,
      courseId,
      status: 'enrolled',
    });

    await enrollment.save();

    res.status(201).json({
      message: 'Enrolled successfully',
      enrollment: await enrollment.populate('courseId'),
    });
  } catch (error) {
    res.status(500).json({ error: 'Failed to enroll' });
  }
}

export async function getStudentEnrollments(req: AuthRequest, res: Response): Promise<void> {
  try {
    const enrollments = await Enrollment.find({ studentId: req.user?.id })
      .populate('courseId')
      .sort({ enrolledAt: -1 });

    res.json({ enrollments });
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch enrollments' });
  }
}

export async function addMentorToCourse(req: AuthRequest, res: Response): Promise<void> {
  try {
    const { courseId, mentorId } = req.body;

    const course = await Course.findById(courseId);
    if (!course) {
      res.status(404).json({ error: 'Course not found' });
      return;
    }

    if (!course.mentors.includes(mentorId)) {
      course.mentors.push(mentorId);
      await course.save();
    }

    res.json({ message: 'Mentor added to course', course });
  } catch (error) {
    res.status(500).json({ error: 'Failed to add mentor' });
  }
}
