import { Wallet } from '../../wallet/entities/wallet.entity';
export declare class Transaction {
    id: string;
    fromWalletId: string;
    toWalletAddress: string;
    amount: number;
    txHash: string;
    status: 'pending' | 'success' | 'failed';
    fee: number;
    pinVerified: boolean;
    blockchainConfirmed: boolean;
    createdAt: Date;
    fromWallet: Wallet;
}
