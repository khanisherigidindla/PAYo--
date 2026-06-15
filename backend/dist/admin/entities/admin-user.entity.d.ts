export declare class AdminUser {
    id: string;
    email: string;
    passwordHash: string;
    role: 'admin' | 'superadmin';
    isActive: boolean;
    createdAt: Date;
}
