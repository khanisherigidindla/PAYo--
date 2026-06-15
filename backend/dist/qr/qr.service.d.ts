import { Repository } from 'typeorm';
import { QrCode } from './entities/qr-code.entity';
import { WalletService } from '../wallet/wallet.service';
export declare class QrService {
    private qrRepository;
    private walletService;
    constructor(qrRepository: Repository<QrCode>, walletService: WalletService);
    generateQr(walletId: string, amount?: number): Promise<QrCode>;
    validateQr(qrData: any): Promise<string>;
}
