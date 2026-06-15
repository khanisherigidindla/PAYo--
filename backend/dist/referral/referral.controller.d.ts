import { ReferralService } from './referral.service';
export declare class ReferralController {
    private referralService;
    constructor(referralService: ReferralService);
    getCode(req: any): Promise<{
        code: string;
    }>;
    getSummary(req: any): Promise<{
        totalReferees: number;
        rewarded: number;
        totalReward: number;
    }>;
    addReferral(req: any, referrerCode: string): Promise<{
        message: string;
    }>;
}
