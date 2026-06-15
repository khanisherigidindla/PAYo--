import { Injectable, BadRequestException, ForbiddenException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { ethers } from 'ethers';
import { Transaction } from './entities/transaction.entity';
import { SendTransactionDto } from './dto/transaction.dto';
import { WalletService } from '../wallet/wallet.service';
import { AuthService } from '../auth/auth.service';

@Injectable()
export class TransactionsService {
  constructor(
    @InjectRepository(Transaction)
    private txRepository: Repository<Transaction>,
    private walletService: WalletService,
    private authService: AuthService,
  ) {}

  async sendTransaction(userId: string, dto: SendTransactionDto) {
    // Verify PIN
    const pinValid = await this.authService.verifyPin(userId, dto.pin);
    if (!pinValid) throw new BadRequestException('Invalid PIN');

    // Get wallet
    const fromWallet = await this.walletService.getOrCreateWallet(userId);
    if (fromWallet.isFrozen) throw new ForbiddenException('Wallet frozen');

    // Check KYC - stub, assume approved for now
    // if (user.kycStatus !== 'approved') throw new ForbiddenException('KYC required');

    // Check balance
    if (fromWallet.balance < dto.amount) throw new BadRequestException('Insufficient balance');

    // Create pending tx
    const tx = this.txRepository.create({
      fromWalletId: fromWallet.id,
      toWalletAddress: dto.toWalletAddress,
      amount: dto.amount,
      status: 'pending',
      pinVerified: true,
    });

    const savedTx = await this.txRepository.save(tx);

    // Mock blockchain transfer
    try {
      // In prod: 
      // const provider = new ethers.JsonRpcProvider(process.env.BSC_RPC);
      // const wallet = new ethers.Wallet(process.env.WALLET_PRIVATE_KEY, provider);
      // const contract = new ethers.Contract(CONTRACT_ADDRESS, ABI, wallet);
      // const txHash = await contract.transfer(toAddress, ethers.parseEther(amount.toString()));
      const mockTxHash = '0xmock' + Math.random().toString(16).substring(2, 66);
      savedTx.txHash = mockTxHash;
      savedTx.blockchainConfirmed = true;
      savedTx.status = 'success';
      await this.txRepository.save(savedTx);

      // Update balance (no fee for mock)
      await this.walletService.walletRepository.update(fromWallet.id, {
        balance: fromWallet.balance - dto.amount,
      });
    } catch (error) {
      savedTx.status = 'failed';
      await this.txRepository.save(savedTx);
      throw error;
    }

    return savedTx;
  }

  async getTransactions(userId: string, page = 1, limit = 10) {
    return this.txRepository.find({
      where: { fromWalletId: userId },  // Own txs
      order: { createdAt: 'DESC' },
      take: limit,
      skip: (page - 1) * limit,
    });
  }

  async getTransaction(id: string) {
    return this.txRepository.findOne({ where: { id } });
  }
}

