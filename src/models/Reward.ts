import { Entity, PrimaryGeneratedColumn, Column, ManyToOne, CreateDateColumn, UpdateDateColumn, Index, Unique } from 'typeorm';
import { User } from './User';
import { Course } from './Course';
import { Test } from './Test';

@Entity('rewards')
@Index(['type'])
export class Reward {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column({ type: 'varchar', length: 255 })
  title: string;

  @Column({ type: 'text' })
  description: string;

  @Column({ type: 'int' })
  costInCoins: number;

  @Column({
    type: 'enum',
    enum: ['discount', 'pass', 'merchandise', 'service'],
  })
  type: 'discount' | 'pass' | 'merchandise' | 'service';

  @Column({ type: 'numeric', precision: 10, scale: 2, nullable: true })
  value: number;

  @Column({ type: 'int', nullable: true })
  quantity: number;

  @Column({
    type: 'enum',
    enum: ['active', 'inactive'],
    default: 'active',
  })
  status: 'active' | 'inactive';

  @CreateDateColumn()
  createdAt: Date;

  @UpdateDateColumn()
  updatedAt: Date;
}

@Entity('reward_redemptions')
@Index(['student'])
@Index(['status'])
export class RewardRedemption {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @ManyToOne(() => User, { eager: true })
  student: User;

  @ManyToOne(() => Reward, { eager: true })
  reward: Reward;

  @Column({ type: 'int' })
  coinsSpent: number;

  @Column({ type: 'timestamp', default: () => 'CURRENT_TIMESTAMP' })
  redeemedAt: Date;

  @Column({ type: 'timestamp', nullable: true })
  claimedAt: Date;

  @Column({
    type: 'enum',
    enum: ['pending', 'claimed', 'expired'],
    default: 'pending',
  })
  status: 'pending' | 'claimed' | 'expired';

  @CreateDateColumn()
  createdAt: Date;

  @UpdateDateColumn()
  updatedAt: Date;
}

@Entity('attendance')
@Unique(['student', 'course', 'date'])
export class Attendance {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @ManyToOne(() => User, { eager: true })
  student: User;

  @ManyToOne(() => Course, { eager: true })
  course: Course;

  @Column({ type: 'date' })
  date: Date;

  @Column({
    type: 'enum',
    enum: ['present', 'absent', 'late'],
    default: 'absent',
  })
  status: 'present' | 'absent' | 'late';

  @CreateDateColumn()
  createdAt: Date;

  @UpdateDateColumn()
  updatedAt: Date;
}

@Entity('certificates')
@Unique(['certificateId'])
@Unique(['verificationCode'])
@Index(['student'])
export class Certificate {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @ManyToOne(() => User, { eager: true })
  student: User;

  @ManyToOne(() => Course, { eager: true })
  course: Course;

  @ManyToOne(() => Test, { eager: true, nullable: true })
  test: Test;

  @Column({ type: 'varchar', length: 255, unique: true })
  certificateId: string;

  @Column({ type: 'timestamp', default: () => 'CURRENT_TIMESTAMP' })
  issuedAt: Date;

  @Column({ type: 'timestamp', nullable: true })
  expiresAt: Date;

  @Column({ type: 'varchar', length: 255, unique: true })
  verificationCode: string;

  @CreateDateColumn()
  createdAt: Date;

  @UpdateDateColumn()
  updatedAt: Date;
}
