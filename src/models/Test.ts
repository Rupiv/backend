import { Entity, PrimaryGeneratedColumn, Column, ManyToOne, CreateDateColumn, UpdateDateColumn, Index } from 'typeorm';
import { Course } from './Course';
import { User } from './User';

interface Question {
  id: string;
  text: string;
  options: string[];
  correctAnswer: number;
  explanation: string;
}

@Entity('tests')
@Index(['course'])
@Index(['subject'])
export class Test {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @ManyToOne(() => Course, { eager: true })
  course: Course;

  @Column({ type: 'varchar', length: 255 })
  title: string;

  @Column({ type: 'varchar', length: 255 })
  subject: string;

  @Column({ type: 'int' })
  duration: number; // in minutes

  @Column({ type: 'numeric', precision: 5, scale: 2, default: 100 })
  totalMarks: number;

  @Column({ type: 'numeric', precision: 5, scale: 2, default: 40 })
  passingMarks: number;

  @Column({ type: 'json' })
  questions: Question[];

  @ManyToOne(() => User, { eager: true })
  createdBy: User;

  @Column({
    type: 'enum',
    enum: ['active', 'archived', 'draft'],
    default: 'active',
  })
  status: 'active' | 'archived' | 'draft';

  @CreateDateColumn()
  createdAt: Date;

  @UpdateDateColumn()
  updatedAt: Date;
}
