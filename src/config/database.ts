import 'reflect-metadata';
import { DataSource } from 'typeorm';
import { User } from '../models/User';
import { Course } from '../models/Course';
import { Enrollment } from '../models/Enrollment';
import { Assignment } from '../models/Assignment';
import { AssignmentSubmission } from '../models/AssignmentSubmission';
import { Test } from '../models/Test';
import { TestResult } from '../models/TestResult';
import { SkillCoin, CoinTransaction } from '../models/SkillCoin';
import { ForumThread, Doubt } from '../models/Forum';
import { Internship, InternshipApplication, Placement, PlacementApplication } from '../models/Placement';
import { Reward, RewardRedemption, Attendance, Certificate } from '../models/Reward';

export const AppDataSource = new DataSource({
  type: 'postgres',
  host: process.env.DB_HOST || 'localhost',
  port: parseInt(process.env.DB_PORT || '5432'),
  username: process.env.DB_USER || 'postgres',
  password: process.env.DB_PASSWORD || 'postgres',
  database: process.env.DB_NAME || 'asap-kerala-lms',
  synchronize: process.env.NODE_ENV !== 'production',
  logging: process.env.NODE_ENV === 'development',
  entities: [
    User,
    Course,
    Enrollment,
    Assignment,
    AssignmentSubmission,
    Test,
    TestResult,
    SkillCoin,
    CoinTransaction,
    ForumThread,
    Doubt,
    Internship,
    InternshipApplication,
    Placement,
    PlacementApplication,
    Reward,
    RewardRedemption,
    Attendance,
    Certificate,
  ],
  migrations: ['src/migrations/*.ts'],
  subscribers: ['src/subscribers/*.ts'],
});

export async function connectDB(): Promise<void> {
  try {
    await AppDataSource.initialize();
    console.log('✓ PostgreSQL connected successfully');
  } catch (error) {
    console.error('✗ PostgreSQL connection failed:', error);
    process.exit(1);
  }
}

export async function disconnectDB(): Promise<void> {
  try {
    if (AppDataSource.isInitialized) {
      await AppDataSource.destroy();
      console.log('✓ PostgreSQL disconnected');
    }
  } catch (error) {
    console.error('✗ PostgreSQL disconnection failed:', error);
  }
}
