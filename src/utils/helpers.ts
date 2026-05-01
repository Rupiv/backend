import jwt from 'jsonwebtoken';
import bcrypt from 'bcrypt';
import { v4 as uuidv4 } from 'uuid';

export interface TokenPayload {
  id: string;
  email: string;
  role: 'student' | 'admin' | 'trainer' | 'mentor';
}

export function generateToken(payload: TokenPayload): string {
  return jwt.sign(payload, process.env.JWT_SECRET || 'secret', {
    expiresIn: process.env.JWT_EXPIRES_IN || '7d',
  });
}

export function verifyToken(token: string): TokenPayload | null {
  try {
    return jwt.verify(token, process.env.JWT_SECRET || 'secret') as TokenPayload;
  } catch {
    return null;
  }
}

export async function hashPassword(password: string): Promise<string> {
  return bcrypt.hash(password, 10);
}

export async function comparePassword(password: string, hash: string): Promise<boolean> {
  return bcrypt.compare(password, hash);
}

export function generateUUID(): string {
  return uuidv4();
}

export function generateCertificateId(): string {
  return `CERT-${Date.now()}-${generateUUID().split('-')[0].toUpperCase()}`;
}

export function generateVerificationCode(): string {
  return generateUUID().replace(/-/g, '').substring(0, 16).toUpperCase();
}

export function calculateCoinsForTest(score: number, maxScore: number, duration: number): number {
  const percentage = (score / maxScore) * 100;
  let coins = 0;

  if (percentage >= 90) coins = 20;
  else if (percentage >= 80) coins = 15;
  else if (percentage >= 70) coins = 10;
  else if (percentage >= 60) coins = 5;
  else coins = 0;

  // Bonus for finishing early (if under half duration)
  if (duration < 30 * 60) coins += 5; // assuming 30 min is typical

  return coins;
}

export function getPaginationParams(
  page?: string | number,
  limit?: string | number
): { skip: number; limit: number } {
  const p = parseInt(String(page || 1), 10);
  const l = parseInt(String(limit || 10), 10);

  return {
    skip: (p - 1) * l,
    limit: l,
  };
}
