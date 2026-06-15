export declare class User {
    id: string;
    mobileNumber: string;
    referralCode: string;
    pinHash: string;
    isActive: boolean;
    kycStatus: 'pending' | 'approved' | 'rejected';
    createdAt: Date;
    updatedAt: Date;
}
