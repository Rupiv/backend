import { Entity, PrimaryGeneratedColumn, Column, ManyToOne, OneToMany, CreateDateColumn, UpdateDateColumn, Index } from 'typeorm';
import { User } from './User';
import { Course } from './Course';
import { Assignment } from './Assignment';

@Entity('forum_threads')
@Index(['category'])
@Index(['createdBy'])
@Index(['status'])
export class ForumThread {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column({ type: 'varchar', length: 255 })
  title: string;

  @Column({ type: 'text' })
  content: string;

  @Column({ type: 'varchar', length: 100 })
  category: string;

  @ManyToOne(() => User, { eager: true })
  createdBy: User;

  @OneToMany(() => ForumReply, (reply) => reply.thread, { eager: true, cascade: true })
  replies: ForumReply[];

  @Column({
    type: 'enum',
    enum: ['active', 'resolved', 'closed'],
    default: 'active',
  })
  status: 'active' | 'resolved' | 'closed';

  @Column({ type: 'int', default: 0 })
  replyCount: number;

  @Column({ type: 'int', default: 0 })
  viewCount: number;

  @CreateDateColumn()
  createdAt: Date;

  @UpdateDateColumn()
  updatedAt: Date;
}

@Entity('forum_replies')
export class ForumReply {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @ManyToOne(() => ForumThread, (thread) => thread.replies)
  thread: ForumThread;

  @ManyToOne(() => User, { eager: true })
  user: User;

  @Column({ type: 'text' })
  content: string;

  @CreateDateColumn()
  createdAt: Date;

  @UpdateDateColumn()
  updatedAt: Date;
}

@Entity('doubts')
@Index(['student'])
@Index(['course'])
@Index(['status'])
@Index(['priority'])
export class Doubt {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @ManyToOne(() => User, { eager: true })
  student: User;

  @ManyToOne(() => Assignment, { eager: true, nullable: true })
  assignment: Assignment;

  @ManyToOne(() => Course, { eager: true })
  course: Course;

  @Column({ type: 'varchar', length: 255 })
  topic: string;

  @Column({ type: 'text' })
  question: string;

  @Column({
    type: 'enum',
    enum: ['low', 'medium', 'high', 'urgent'],
    default: 'medium',
  })
  priority: 'low' | 'medium' | 'high' | 'urgent';

  @ManyToOne(() => User, { eager: true, nullable: true })
  assignedTo: User;

  @Column({ type: 'text', nullable: true })
  reply: string;

  @Column({
    type: 'enum',
    enum: ['open', 'in_progress', 'resolved', 'pending'],
    default: 'open',
  })
  status: 'open' | 'in_progress' | 'resolved' | 'pending';

  @CreateDateColumn()
  createdAt: Date;

  @UpdateDateColumn()
  updatedAt: Date;
}
