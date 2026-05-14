import { Entity, PrimaryGeneratedColumn, Column, ManyToOne, CreateDateColumn, UpdateDateColumn, Index, Unique } from 'typeorm';
import { Test } from './Test';
import { User } from './User';

@Entity('test_results')
@Unique(['test', 'student'])
@Index(['passed'])
@Index(['student'])
export class TestResult {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @ManyToOne(() => Test, { eager: true })
  test: Test;

  @ManyToOne(() => User, { eager: true })
  student: User;

  @Column({ type: 'numeric', precision: 5, scale: 2 })
  score: number;

  @Column({ type: 'numeric', precision: 5, scale: 2 })
  maxScore: number;

  @Column({ type: 'int' })
  correctAnswers: number;

  @Column({ type: 'int' })
  totalQuestions: number;

  @Column({ type: 'int', nullable: true })
  rank: number;

  @Column({ type: 'boolean' })
  passed: boolean;

  @Column({ type: 'timestamp', default: () => 'CURRENT_TIMESTAMP' })
  completedAt: Date;

  @Column({ type: 'int' })
  duration: number; // time taken in seconds

  @Column({ type: 'int', default: 0 })
  coinsEarned: number;

  @Column({ type: 'boolean', default: false })
  certificateIssued: boolean;

  @CreateDateColumn()
  createdAt: Date;

  @UpdateDateColumn()
  updatedAt: Date;
}
