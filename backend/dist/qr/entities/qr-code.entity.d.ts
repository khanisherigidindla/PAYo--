import { Wallet } from '../../wallet/entities/wallet.entity';
export declare class QrCode {
    id: string;
    walletId: string;
    wallet: Wallet;
    qrData: {
        address: string;
        amount?: number;
        expiry: number;
    };
    isExpired: boolean;
    createdAt: Date;
    expiresAt: Date;
}
