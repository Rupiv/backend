import { Entity, PrimaryGeneratedColumn, Column, ManyToOne, CreateDateColumn, UpdateDateColumn, Index } from 'typeorm';
import { Course } from './Course';
import { User } from './User';

@Entity('assignments')
@Index(['course'])
@Index(['dueDate'])
export class Assignment {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @ManyToOne(() => Course, { eager: true })
  course: Course;

  @Column({ type: 'varchar', length: 255 })
  title: string;

  @Column({ type: 'text' })
  description: string;

  @Column({ type: 'numeric', precision: 5, scale: 2, default: 100 })
  maxMarks: number;

  @Column({ type: 'timestamp' })
  dueDate: Date;

  @ManyToOne(() => User, { eager: true })
  createdBy: User;

  @Column({
    type: 'enum',
    enum: ['active', 'archived'],
    default: 'active',
  })
  status: 'active' | 'archived';

  @CreateDateColumn()
  createdAt: Date;

  @UpdateDateColumn()
  updatedAt: Date;
}
