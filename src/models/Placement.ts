import { Entity, PrimaryGeneratedColumn, Column, ManyToOne, CreateDateColumn, UpdateDateColumn, Index, Unique } from 'typeorm';
import { User } from './User';

@Entity('internships')
@Index(['status'])
export class Internship {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column({ type: 'varchar', length: 255 })
  companyName: string;

  @Column({ type: 'varchar', length: 255 })
  position: string;

  @Column({ type: 'text' })
  description: string;

  @Column({ type: 'varchar', length: 100 })
  duration: string;

  @Column({ type: 'numeric', precision: 10, scale: 2 })
  stipend: number;

  @Column({ type: 'varchar', length: 255 })
  location: string;

  @Column({ type: 'json' })
  requirements: string[];

  @ManyToOne(() => User, { eager: true })
  postedBy: User;

  @Column({
    type: 'enum',
    enum: ['active', 'closed', 'filled'],
    default: 'active',
  })
  status: 'active' | 'closed' | 'filled';

  @CreateDateColumn()
  createdAt: Date;

  @UpdateDateColumn()
  updatedAt: Date;
}

@Entity('internship_applications')
@Unique(['internship', 'student'])
export class InternshipApplication {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @ManyToOne(() => Internship, { eager: true })
  internship: Internship;

  @ManyToOne(() => User, { eager: true })
  student: User;

  @Column({
    type: 'enum',
    enum: ['applied', 'shortlisted', 'selected', 'rejected', 'completed'],
    default: 'applied',
  })
  status: 'applied' | 'shortlisted' | 'selected' | 'rejected' | 'completed';

  @Column({ type: 'timestamp', default: () => 'CURRENT_TIMESTAMP' })
  appliedAt: Date;

  @Column({ type: 'timestamp', nullable: true })
  completedAt: Date;

  @CreateDateColumn()
  createdAt: Date;

  @UpdateDateColumn()
  updatedAt: Date;
}

@Entity('placements')
@Index(['status'])
export class Placement {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column({ type: 'varchar', length: 255 })
  companyName: string;

  @Column({ type: 'varchar', length: 255 })
  position: string;

  @Column({ type: 'text' })
  description: string;

  @Column({ type: 'numeric', precision: 10, scale: 2 })
  salary: number;

  @Column({ type: 'varchar', length: 255 })
  location: string;

  @Column({ type: 'json' })
  requirements: string[];

  @ManyToOne(() => User, { eager: true })
  postedBy: User;

  @Column({
    type: 'enum',
    enum: ['active', 'closed', 'filled'],
    default: 'active',
  })
  status: 'active' | 'closed' | 'filled';

  @CreateDateColumn()
  createdAt: Date;

  @UpdateDateColumn()
  updatedAt: Date;
}

@Entity('placement_applications')
@Unique(['placement', 'student'])
export class PlacementApplication {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @ManyToOne(() => Placement, { eager: true })
  placement: Placement;

  @ManyToOne(() => User, { eager: true })
  student: User;

  @Column({
    type: 'enum',
    enum: ['applied', 'shortlisted', 'interviewed', 'offer_received', 'rejected'],
    default: 'applied',
  })
  status: 'applied' | 'shortlisted' | 'interviewed' | 'offer_received' | 'rejected';

  @Column({ type: 'boolean', default: false })
  offerReceived: boolean;

  @Column({ type: 'numeric', precision: 10, scale: 2, nullable: true })
  offeredSalary: number;

  @Column({ type: 'timestamp', default: () => 'CURRENT_TIMESTAMP' })
  appliedAt: Date;

  @CreateDateColumn()
  createdAt: Date;

  @UpdateDateColumn()
  updatedAt: Date;
}
