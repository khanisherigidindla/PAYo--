import { Repository } from 'typeorm';
import { Wallet } from './entities/wallet.entity';
export declare class WalletService {
    private walletRepository;
    constructor(walletRepository: Repository<Wallet>);
    getOrCreateWallet(userId: string): Promise<Wallet>;
    getBalance(userId: string): Promise<number>;
    private generateWalletAddress;
    freezeWallet(userId: string, adminId: string): Promise<void>;
    unfreezeWallet(userId: string): Promise<void>;
}
