import { User } from '../../auth/entities/user.entity';
export declare class Referral {
    id: string;
    referrerId: string;
    refereeId: string;
    rewardPaid: boolean;
    createdAt: Date;
    referrer: User;
    referee: User;
}
