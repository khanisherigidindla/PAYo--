import { Repository } from 'typeorm';
import { Referral } from './entities/referral.entity';
import { User } from '../auth/entities/user.entity';
export declare class ReferralService {
    private referralRepository;
    private userRepository;
    constructor(referralRepository: Repository<Referral>, userRepository: Repository<User>);
    generateReferralCode(userId: string): Promise<string>;
    getReferralSummary(userId: string): Promise<{
        totalReferees: number;
        rewarded: number;
        totalReward: number;
    }>;
    addReferral(referrerCode: string, refereeId: string): Promise<void>;
}
