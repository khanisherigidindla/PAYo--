import { Entity, PrimaryGeneratedColumn, Column, CreateDateColumn, ManyToOne, JoinColumn } from 'typeorm';
import { User } from '../../auth/entities/user.entity';

@Entity('wallets')
export class Wallet {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column()
  userId: string;

  @ManyToOne(() => User, user => user.id)
  @JoinColumn({ name: 'userId' })
  user: User;

  @Column({ unique: true })
  walletAddress: string;

  @Column('decimal', { precision: 36, scale: 18, default: 0 })
  balance: number;

  @Column({ default: false })
  isFrozen: boolean;

  @Column({ nullable: true })
  frozenBy: string;

  @Column({ type: 'timestamp', nullable: true })
  frozenAt: Date;

  @CreateDateColumn()
  createdAt: Date;
}

