import { User } from '../../auth/entities/user.entity';
export declare class KycRecord {
    id: string;
    userId: string;
    user: User;
    documentFront: Buffer;
    documentBack: Buffer;
    selfie: Buffer;
    status: 'pending' | 'approved' | 'rejected' | 'resubmit';
    adminNotes: string;
    reviewedBy: string;
    createdAt: Date;
}
