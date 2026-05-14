import { Entity, PrimaryGeneratedColumn, Column, ManyToOne, ManyToMany, JoinTable, CreateDateColumn, UpdateDateColumn, Index } from 'typeorm';
import { User } from './User';

@Entity('courses')
@Index(['title'])
@Index(['sector'])
export class Course {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column({ type: 'varchar', length: 255, unique: true })
  title: string;

  @Column({ type: 'text' })
  description: string;

  @Column({ type: 'varchar', length: 100 })
  sector: string;

  @Column({
    type: 'enum',
    enum: ['Online', 'Offline', 'Hybrid'],
    default: 'Online',
  })
  mode: 'Online' | 'Offline' | 'Hybrid';

  @Column({ type: 'varchar', length: 100 })
  duration: string;

  @Column({ type: 'numeric', precision: 10, scale: 2, default: 0 })
  fee: number;

  @ManyToMany(() => User, { eager: true })
  @JoinTable()
  mentors: User[];

  @ManyToOne(() => User, { eager: true })
  createdBy: User;

  @Column({
    type: 'enum',
    enum: ['active', 'inactive', 'draft'],
    default: 'active',
  })
  status: 'active' | 'inactive' | 'draft';

  @Column({ type: 'int', nullable: true })
  nsqfLevel: number;

  @Column({ type: 'text', nullable: true })
  imageUrl: string;

  @CreateDateColumn()
  createdAt: Date;

  @UpdateDateColumn()
  updatedAt: Date;
}
