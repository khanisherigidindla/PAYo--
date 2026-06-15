import { WalletService } from './wallet.service';
export declare class WalletController {
    private walletService;
    constructor(walletService: WalletService);
    getDetails(req: any): Promise<import("./entities/wallet.entity").Wallet>;
}
