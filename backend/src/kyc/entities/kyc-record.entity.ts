import { Entity, PrimaryGeneratedColumn, Column, CreateDateColumn, ManyToOne, JoinColumn } from 'typeorm';
import { User } from '../../auth/entities/user.entity';

@Entity('kyc_records')
export class KycRecord {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column()
  userId: string;

  @ManyToOne(() => User, user => user.id)
  @JoinColumn({ name: 'userId' })
  user: User;

  @Column({ type: 'bytea', nullable: true })
  documentFront: Buffer;

  @Column({ type: 'bytea', nullable: true })
  documentBack: Buffer;

  @Column({ type: 'bytea', nullable: true })
  selfie: Buffer;

  @Column({ default: 'pending' })
  status: 'pending' | 'approved' | 'rejected' | 'resubmit';

  @Column({ type: 'text', nullable: true })
  adminNotes: string;

  @Column({ nullable: true })
  reviewedBy: string;

  @CreateDateColumn()
  createdAt: Date;
}

