import { Entity, PrimaryGeneratedColumn, Column, ManyToOne, CreateDateColumn, UpdateDateColumn, Index, Unique } from 'typeorm';
import { User } from './User';
import { Course } from './Course';

@Entity('enrollments')
@Unique(['student', 'course'])
@Index(['status'])
export class Enrollment {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @ManyToOne(() => User, { eager: true })
  student: User;

  @ManyToOne(() => Course, { eager: true })
  course: Course;

  @Column({
    type: 'enum',
    enum: ['enrolled', 'completed', 'dropped', 'suspended'],
    default: 'enrolled',
  })
  status: 'enrolled' | 'completed' | 'dropped' | 'suspended';

  @Column({ type: 'timestamp', default: () => 'CURRENT_TIMESTAMP' })
  enrolledAt: Date;

  @Column({ type: 'timestamp', nullable: true })
  completedAt: Date;

  @Column({ type: 'int', default: 0 })
  progress: number;

  @CreateDateColumn()
  createdAt: Date;

  @UpdateDateColumn()
  updatedAt: Date;
}
