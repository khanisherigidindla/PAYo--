import { Injectable, BadRequestException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { QrCode } from './entities/qr-code.entity';
import { WalletService } from '../wallet/wallet.service';

@Injectable()
export class QrService {
  constructor(
    @InjectRepository(QrCode)
    private qrRepository: Repository<QrCode>,
    private walletService: WalletService,
  ) {}

  async generateQr(walletId: string, amount?: number) {
    const expiry = new Date(Date.now() + 60 * 60 * 1000); // 60 min

    const qrData = {
      address: '', // Will set from wallet
      amount,
      expiry: expiry.getTime(),
    };

    const wallet = await this.walletService.getOrCreateWallet(walletId);  // Wait, walletId vs userId - adjust
    qrData.address = wallet.walletAddress;

    const qr = this.qrRepository.create({
      walletId: wallet.id,
      qrData,
      expiresAt: expiry,
    });

    const saved = await this.qrRepository.save(qr);
    return saved;
  }

  async validateQr(qrData: any) {
    if (Date.now() > qrData.expiry) {
      throw new BadRequestException('QR expired');
    }

    const qr = await this.qrRepository.findOne({
      where: { qrData: qrData },
    });

    if (!qr || qr.isExpired) {
      throw new BadRequestException('Invalid QR');
    }

    return qr.wallet.walletAddress;
  }
}

