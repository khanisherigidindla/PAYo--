import { Entity, PrimaryGeneratedColumn, Column, CreateDateColumn, UpdateDateColumn, OneToMany } from 'typeorm';
import { KycRecord } from '../../kyc/entities/kyc-record.entity';  // Fwd ref for now
import { Wallet } from '../../wallet/entities/wallet.entity';

@Entity('users')
export class User {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column({ unique: true })
  mobileNumber: string;

  @Column({ unique: true, nullable: true })
  referralCode: string;

  @Column({ nullable: true })
  pinHash: string;

  @Column({ default: true })
  isActive: boolean;

  @Column({ default: 'pending' })
  kycStatus: 'pending' | 'approved' | 'rejected';

  @CreateDateColumn()
  createdAt: Date;

  @UpdateDateColumn()
  updatedAt: Date;

  // Relations (add later)
  // @OneToMany(() => KycRecord, kyc => kyc.user)
  // kycRecords: KycRecord[];
  // @OneToMany(() => Wallet, wallet => wallet.user)
  // wallet: Wallet;
}

