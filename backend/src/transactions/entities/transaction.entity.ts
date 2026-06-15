import { Entity, PrimaryGeneratedColumn, Column, CreateDateColumn, ManyToOne, JoinColumn } from 'typeorm';
import { Wallet } from '../../wallet/entities/wallet.entity';

@Entity('transactions')
export class Transaction {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column()
  fromWalletId: string;

  @Column()
  toWalletAddress: string;

  @Column('decimal', { precision: 36, scale: 18 })
  amount: number;

  @Column({ nullable: true })
  txHash: string;

  @Column({ default: 'pending' })
  status: 'pending' | 'success' | 'failed';

  @Column('decimal', { precision: 36, scale: 18, default: 0 })
  fee: number;

  @Column({ default: false })
  pinVerified: boolean;

  @Column({ default: false })
  blockchainConfirmed: boolean;

  @CreateDateColumn()
  createdAt: Date;

  @ManyToOne(() => Wallet)
  @JoinColumn({ name: 'fromWalletId' })
  fromWallet: Wallet;
}

