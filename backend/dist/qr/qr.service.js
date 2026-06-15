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
exports.QrService = void 0;
const common_1 = require("@nestjs/common");
const typeorm_1 = require("@nestjs/typeorm");
const typeorm_2 = require("typeorm");
const qr_code_entity_1 = require("./entities/qr-code.entity");
const wallet_service_1 = require("../wallet/wallet.service");
let QrService = class QrService {
    constructor(qrRepository, walletService) {
        this.qrRepository = qrRepository;
        this.walletService = walletService;
    }
    async generateQr(walletId, amount) {
        const expiry = new Date(Date.now() + 60 * 60 * 1000);
        const qrData = {
            address: '',
            amount,
            expiry: expiry.getTime(),
        };
        const wallet = await this.walletService.getOrCreateWallet(walletId);
        qrData.address = wallet.walletAddress;
        const qr = this.qrRepository.create({
            walletId: wallet.id,
            qrData,
            expiresAt: expiry,
        });
        const saved = await this.qrRepository.save(qr);
        return saved;
    }
    async validateQr(qrData) {
        if (Date.now() > qrData.expiry) {
            throw new common_1.BadRequestException('QR expired');
        }
        const qr = await this.qrRepository.findOne({
            where: { qrData: qrData },
        });
        if (!qr || qr.isExpired) {
            throw new common_1.BadRequestException('Invalid QR');
        }
        return qr.wallet.walletAddress;
    }
};
exports.QrService = QrService;
exports.QrService = QrService = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, typeorm_1.InjectRepository)(qr_code_entity_1.QrCode)),
    __metadata("design:paramtypes", [typeorm_2.Repository,
        wallet_service_1.WalletService])
], QrService);
//# sourceMappingURL=qr.service.js.map