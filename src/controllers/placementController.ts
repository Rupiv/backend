import { Request, Response } from 'express';
import { Internship, InternshipApplication, Placement, PlacementApplication } from '../models';

interface AuthRequest extends Request {
  user?: {
    id: string;
    email: string;
    role: string;
  };
}

// INTERNSHIPS
export async function createInternship(req: AuthRequest, res: Response): Promise<void> {
  try {
    const { companyName, position, description, duration, stipend, location, requirements } = req.body;

    if (!companyName || !position || !description) {
      res.status(400).json({ error: 'Missing required fields' });
      return;
    }

    const internship = new Internship({
      companyName,
      position,
      description,
      duration,
      stipend: stipend || 0,
      location,
      requirements: requirements || [],
      postedBy: req.user?.id,
    });

    await internship.save();
    res.status(201).json({ message: 'Internship posted', internship });
  } catch (error) {
    res.status(500).json({ error: 'Failed to create internship' });
  }
}

export async function getAllInternships(req: Request, res: Response): Promise<void> {
  try {
    const { page = 1, limit = 10 } = req.query;
    const skip = (parseInt(String(page)) - 1) * parseInt(String(limit));

    const internships = await Internship.find({ status: 'active' })
      .skip(skip)
      .limit(parseInt(String(limit)))
      .populate('postedBy', 'name email');

    const total = await Internship.countDocuments({ status: 'active' });

    res.json({
      internships,
      pagination: {
        page: parseInt(String(page)),
        limit: parseInt(String(limit)),
        total,
        pages: Math.ceil(total / parseInt(String(limit))),
      },
    });
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch internships' });
  }
}

export async function applyInternship(req: AuthRequest, res: Response): Promise<void> {
  try {
    const { internshipId } = req.body;

    if (!internshipId) {
      res.status(400).json({ error: 'Internship ID required' });
      return;
    }

    const internship = await Internship.findById(internshipId);
    if (!internship) {
      res.status(404).json({ error: 'Internship not found' });
      return;
    }

    const existing = await InternshipApplication.findOne({
      internshipId,
      studentId: req.user?.id,
    });

    if (existing) {
      res.status(409).json({ error: 'Already applied' });
      return;
    }

    const application = new InternshipApplication({
      internshipId,
      studentId: req.user?.id,
    });

    await application.save();
    res.status(201).json({ message: 'Application submitted', application });
  } catch (error) {
    res.status(500).json({ error: 'Failed to apply' });
  }
}

export async function getMyInternshipApplications(req: AuthRequest, res: Response): Promise<void> {
  try {
    const applications = await InternshipApplication.find({ studentId: req.user?.id })
      .populate('internshipId')
      .sort({ appliedAt: -1 });

    res.json({ applications });
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch applications' });
  }
}

// PLACEMENTS
export async function createPlacement(req: AuthRequest, res: Response): Promise<void> {
  try {
    const { companyName, position, description, salary, location, requirements } = req.body;

    if (!companyName || !position || !description) {
      res.status(400).json({ error: 'Missing required fields' });
      return;
    }

    const placement = new Placement({
      companyName,
      position,
      description,
      salary: salary || 0,
      location,
      requirements: requirements || [],
      postedBy: req.user?.id,
    });

    await placement.save();
    res.status(201).json({ message: 'Placement posted', placement });
  } catch (error) {
    res.status(500).json({ error: 'Failed to create placement' });
  }
}

export async function getAllPlacements(req: Request, res: Response): Promise<void> {
  try {
    const { page = 1, limit = 10 } = req.query;
    const skip = (parseInt(String(page)) - 1) * parseInt(String(limit));

    const placements = await Placement.find({ status: 'active' })
      .skip(skip)
      .limit(parseInt(String(limit)))
      .populate('postedBy', 'name email');

    const total = await Placement.countDocuments({ status: 'active' });

    res.json({
      placements,
      pagination: {
        page: parseInt(String(page)),
        limit: parseInt(String(limit)),
        total,
        pages: Math.ceil(total / parseInt(String(limit))),
      },
    });
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch placements' });
  }
}

export async function applyPlacement(req: AuthRequest, res: Response): Promise<void> {
  try {
    const { placementId } = req.body;

    if (!placementId) {
      res.status(400).json({ error: 'Placement ID required' });
      return;
    }

    const placement = await Placement.findById(placementId);
    if (!placement) {
      res.status(404).json({ error: 'Placement not found' });
      return;
    }

    const existing = await PlacementApplication.findOne({
      placementId,
      studentId: req.user?.id,
    });

    if (existing) {
      res.status(409).json({ error: 'Already applied' });
      return;
    }

    const application = new PlacementApplication({
      placementId,
      studentId: req.user?.id,
    });

    await application.save();
    res.status(201).json({ message: 'Application submitted', application });
  } catch (error) {
    res.status(500).json({ error: 'Failed to apply' });
  }
}

export async function getMyPlacementApplications(req: AuthRequest, res: Response): Promise<void> {
  try {
    const applications = await PlacementApplication.find({ studentId: req.user?.id })
      .populate('placementId')
      .sort({ appliedAt: -1 });

    res.json({ applications });
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch applications' });
  }
}
