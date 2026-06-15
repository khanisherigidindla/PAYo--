import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { crypto } from 'crypto';
import { Wallet } from './entities/wallet.entity';

@Injectable()
export class WalletService {
  constructor(
    @InjectRepository(Wallet)
    private walletRepository: Repository<Wallet>,
  ) {}

  async getOrCreateWallet(userId: string) {
    let wallet = await this.walletRepository.findOne({ where: { userId } });
    if (!wallet) {
      const address = this.generateWalletAddress();
      wallet = this.walletRepository.create({
        userId,
        walletAddress: address,
        balance: 0,
      });
      await this.walletRepository.save(wallet);
    }
    return wallet;
  }

  async getBalance(userId: string) {
    const wallet = await this.walletRepository.findOne({ where: { userId } });
    return wallet ? wallet.balance : 0;
  }

  private generateWalletAddress(): string {
    return 'PAYO' + crypto.randomBytes(16).toString('hex').substring(0, 32).toUpperCase();
  }

  async freezeWallet(userId: string, adminId: string) {
    await this.walletRepository.update({ userId }, {
      isFrozen: true,
      frozenBy: adminId,
      frozenAt: new Date(),
    });
  }

  async unfreezeWallet(userId: string) {
    await this.walletRepository.update({ userId }, {
      isFrozen: false,
      frozenBy: null,
      frozenAt: null,
    });
  }
}

