import { Entity, PrimaryGeneratedColumn, Column, ManyToOne, CreateDateColumn, UpdateDateColumn, Index, Unique } from 'typeorm';
import { User } from './User';

@Entity('skill_coins')
@Unique(['student'])
@Index(['balance'])
export class SkillCoin {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @ManyToOne(() => User, { eager: true })
  student: User;

  @Column({ type: 'int', default: 0 })
  balance: number;

  @CreateDateColumn()
  createdAt: Date;

  @UpdateDateColumn()
  updatedAt: Date;
}

@Entity('coin_transactions')
@Index(['student'])
@Index(['type'])
@Index(['createdAt'])
export class CoinTransaction {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @ManyToOne(() => User, { eager: true })
  student: User;

  @Column({ type: 'int' })
  amount: number;

  @Column({
    type: 'enum',
    enum: ['earn', 'redeem', 'transfer'],
  })
  type: 'earn' | 'redeem' | 'transfer';

  @Column({ type: 'varchar', length: 255 })
  activity: string;

  @Column({ type: 'varchar', length: 255, nullable: true })
  source: string;

  @Column({ type: 'int' })
  balanceAfter: number;

  @CreateDateColumn()
  createdAt: Date;

  @UpdateDateColumn()
  updatedAt: Date;
}
