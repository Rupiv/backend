import { Entity, PrimaryGeneratedColumn, Column, ManyToOne, CreateDateColumn, UpdateDateColumn, Index, Unique } from 'typeorm';
import { Assignment } from './Assignment';
import { User } from './User';

@Entity('assignment_submissions')
@Unique(['assignment', 'student'])
@Index(['status'])
export class AssignmentSubmission {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @ManyToOne(() => Assignment, { eager: true })
  assignment: Assignment;

  @ManyToOne(() => User, { eager: true })
  student: User;

  @Column({ type: 'text' })
  fileUrl: string;

  @Column({ type: 'timestamp', default: () => 'CURRENT_TIMESTAMP' })
  submittedAt: Date;

  @Column({ type: 'numeric', precision: 5, scale: 2, nullable: true })
  marks: number;

  @Column({ type: 'text', nullable: true })
  feedback: string;

  @Column({
    type: 'enum',
    enum: ['submitted', 'under_review', 'graded'],
    default: 'submitted',
  })
  status: 'submitted' | 'under_review' | 'graded';

  @CreateDateColumn()
  createdAt: Date;

  @UpdateDateColumn()
  updatedAt: Date;
}
