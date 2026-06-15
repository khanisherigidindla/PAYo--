import { UpdateKycDto, ListQueryDto } from './dto/admin.dto';
import { KycService } from '../kyc/kyc.service';
import { WalletService } from '../wallet/wallet.service';
import { AuthService } from '../auth/auth.service';
export declare class AdminController {
    private kycService;
    private walletService;
    private authService;
    constructor(kycService: KycService, walletService: WalletService, authService: AuthService);
    listUsers(query: ListQueryDto): Promise<{
        total: number;
        page: number;
        data: any[];
    }>;
    approveKyc(id: string, dto: UpdateKycDto): Promise<import("../kyc/entities/kyc-record.entity").KycRecord>;
    freezeWallet(userId: string): Promise<{
        message: string;
    }>;
    dashboard(): Promise<{
        totalUsers: number;
        totalTransactions: number;
        totalVolume: number;
    }>;
    allTransactions(query: ListQueryDto): Promise<any[]>;
}
