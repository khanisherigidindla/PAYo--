"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
var __param = (this && this.__param) || function (paramIndex, decorator) {
    return function (target, key) { decorator(target, key, paramIndex); }
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.TransactionsService = void 0;
const common_1 = require("@nestjs/common");
const typeorm_1 = require("@nestjs/typeorm");
const typeorm_2 = require("typeorm");
const transaction_entity_1 = require("./entities/transaction.entity");
const wallet_service_1 = require("../wallet/wallet.service");
const auth_service_1 = require("../auth/auth.service");
let TransactionsService = class TransactionsService {
    constructor(txRepository, walletService, authService) {
        this.txRepository = txRepository;
        this.walletService = walletService;
        this.authService = authService;
    }
    async sendTransaction(userId, dto) {
        const pinValid = await this.authService.verifyPin(userId, dto.pin);
        if (!pinValid)
            throw new common_1.BadRequestException('Invalid PIN');
        const fromWallet = await this.walletService.getOrCreateWallet(userId);
        if (fromWallet.isFrozen)
            throw new common_1.ForbiddenException('Wallet frozen');
        if (fromWallet.balance < dto.amount)
            throw new common_1.BadRequestException('Insufficient balance');
        const tx = this.txRepository.create({
            fromWalletId: fromWallet.id,
            toWalletAddress: dto.toWalletAddress,
            amount: dto.amount,
            status: 'pending',
            pinVerified: true,
        });
        const savedTx = await this.txRepository.save(tx);
        try {
            const mockTxHash = '0xmock' + Math.random().toString(16).substring(2, 66);
            savedTx.txHash = mockTxHash;
            savedTx.blockchainConfirmed = true;
            savedTx.status = 'success';
            await this.txRepository.save(savedTx);
            await this.walletService.walletRepository.update(fromWallet.id, {
                balance: fromWallet.balance - dto.amount,
            });
        }
        catch (error) {
            savedTx.status = 'failed';
            await this.txRepository.save(savedTx);
            throw error;
        }
        return savedTx;
    }
    async getTransactions(userId, page = 1, limit = 10) {
        return this.txRepository.find({
            where: { fromWalletId: userId },
            order: { createdAt: 'DESC' },
            take: limit,
            skip: (page - 1) * limit,
        });
    }
    async getTransaction(id) {
        return this.txRepository.findOne({ where: { id } });
    }
};
exports.TransactionsService = TransactionsService;
exports.TransactionsService = TransactionsService = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, typeorm_1.InjectRepository)(transaction_entity_1.Transaction)),
    __metadata("design:paramtypes", [typeorm_2.Repository,
        wallet_service_1.WalletService,
        auth_service_1.AuthService])
], TransactionsService);
//# sourceMappingURL=transactions.service.js.map