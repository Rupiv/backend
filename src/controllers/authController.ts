import { Request, Response } from 'express';
import { AppDataSource } from '../config/database';
import { User } from '../models/User';
import { SkillCoin } from '../models/SkillCoin';
import { hashPassword, comparePassword, generateToken } from '../utils/helpers';

const userRepository = AppDataSource.getRepository(User);
const skillCoinRepository = AppDataSource.getRepository(SkillCoin);

export async function register(req: Request, res: Response): Promise<void> {
  try {
    const { name, email, password, phone, college, role = 'student' } = req.body;

    // Validation
    if (!name || !email || !password || !phone) {
      res.status(400).json({ error: 'Missing required fields' });
      return;
    }

    // Check if user exists
    const existingUser = await userRepository.findOne({
      where: { email: email.toLowerCase() }
    });
    if (existingUser) {
      res.status(409).json({ error: 'Email already registered' });
      return;
    }

    // Hash password
    const hashedPassword = await hashPassword(password);

    // Create user
    const user = userRepository.create({
      name,
      email: email.toLowerCase(),
      password: hashedPassword,
      phone,
      college,
      role: role as 'student' | 'admin' | 'trainer' | 'mentor',
      status: role === 'student' ? 'pending' : 'active',
    });

    await userRepository.save(user);

    // Create skill coin wallet for students
    if (role === 'student') {
      const skillCoin = skillCoinRepository.create({
        student: user,
        balance: 0,
      });
      await skillCoinRepository.save(skillCoin);
    }

    const token = generateToken({
      id: user.id,
      email: user.email,
      role: user.role,
    });

    res.status(201).json({
      message: 'User registered successfully',
      user: {
        id: user.id,
        name: user.name,
        email: user.email,
        role: user.role,
        status: user.status,
      },
      token,
    });
  } catch (error) {
    console.error('Registration error:', error);
    res.status(500).json({ error: 'Registration failed' });
  }
}

export async function login(req: Request, res: Response): Promise<void> {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      res.status(400).json({ error: 'Email and password required' });
      return;
    }

    const user = await userRepository.findOne({
      where: { email: email.toLowerCase() }
    });
    if (!user) {
      res.status(401).json({ error: 'Invalid credentials' });
      return;
    }

    const passwordMatch = await comparePassword(password, user.password);
    if (!passwordMatch) {
      res.status(401).json({ error: 'Invalid credentials' });
      return;
    }

    const token = generateToken({
      id: user.id,
      email: user.email,
      role: user.role,
    });

    res.json({
      message: 'Login successful',
      user: {
        id: user.id,
        name: user.name,
        email: user.email,
        role: user.role,
        status: user.status,
        college: user.college,
      },
      token,
    });
  } catch (error) {
    console.error('Login error:', error);
    res.status(500).json({ error: 'Login failed' });
  }
}

export async function getProfile(req: any, res: Response): Promise<void> {
  try {
    const user = await userRepository.findOne({
      where: { id: req.user.id },
      select: {
        id: true,
        name: true,
        email: true,
        phone: true,
        role: true,
        status: true,
        college: true,
        profileImage: true,
        specialization: true,
        createdAt: true,
        updatedAt: true,
      },
    });

    if (!user) {
      res.status(404).json({ error: 'User not found' });
      return;
    }

    res.json({ user });
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch profile' });
  }
}

export async function updateProfile(req: any, res: Response): Promise<void> {
  try {
    const { name, phone, college, profileImage } = req.body;

    const user = await userRepository.findOne({
      where: { id: req.user.id }
    });

    if (!user) {
      res.status(404).json({ error: 'User not found' });
      return;
    }

    user.name = name || user.name;
    user.phone = phone || user.phone;
    user.college = college || user.college;
    user.profileImage = profileImage || user.profileImage;

    await userRepository.save(user);

    res.json({ message: 'Profile updated', user });
  } catch (error) {
    res.status(500).json({ error: 'Failed to update profile' });
  }
}
