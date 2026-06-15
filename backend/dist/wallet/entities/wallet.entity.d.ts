import { User } from '../../auth/entities/user.entity';
export declare class Wallet {
    id: string;
    userId: string;
    user: User;
    walletAddress: string;
    balance: number;
    isFrozen: boolean;
    frozenBy: string;
    frozenAt: Date;
    createdAt: Date;
}
