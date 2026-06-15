import { Repository } from 'typeorm';
import { Transaction } from './entities/transaction.entity';
import { SendTransactionDto } from './dto/transaction.dto';
import { WalletService } from '../wallet/wallet.service';
import { AuthService } from '../auth/auth.service';
export declare class TransactionsService {
    private txRepository;
    private walletService;
    private authService;
    constructor(txRepository: Repository<Transaction>, walletService: WalletService, authService: AuthService);
    sendTransaction(userId: string, dto: SendTransactionDto): Promise<Transaction>;
    getTransactions(userId: string, page?: number, limit?: number): Promise<Transaction[]>;
    getTransaction(id: string): Promise<Transaction>;
}
