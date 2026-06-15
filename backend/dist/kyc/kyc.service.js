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
exports.KycService = void 0;
const common_1 = require("@nestjs/common");
const typeorm_1 = require("@nestjs/typeorm");
const typeorm_2 = require("typeorm");
const kyc_record_entity_1 = require("./entities/kyc-record.entity");
let KycService = class KycService {
    constructor(kycRepository) {
        this.kycRepository = kycRepository;
    }
    async submitKyc(userId, files) {
        const existing = await this.kycRepository.findOne({ where: { userId } });
        if (existing && existing.status !== 'resubmit') {
            throw new common_1.BadRequestException('KYC already submitted or approved');
        }
        const kycData = this.kycRepository.create({
            userId,
            documentFront: files.documentFront ? files.documentFront.buffer : null,
            documentBack: files.documentBack ? files.documentBack.buffer : null,
            selfie: files.selfie ? files.selfie.buffer : null,
        });
        if (!kycData.documentFront || !kycData.selfie) {
            throw new common_1.BadRequestException('Document and selfie required');
        }
        return this.kycRepository.save(kycData);
    }
    async getStatus(userId) {
        const latest = await this.kycRepository.findOne({
            where: { userId },
            order: { createdAt: 'DESC' },
        });
        return latest || { status: 'pending' };
    }
    async updateStatus(kycId, dto, adminId) {
        const kyc = await this.kycRepository.findOne({ where: { id: kycId } });
        if (!kyc)
            throw new common_1.BadRequestException('KYC record not found');
        kyc.status = dto.status;
        kyc.adminNotes = dto.adminNotes;
        kyc.reviewedBy = adminId;
        const saved = await this.kycRepository.save(kyc);
        if (dto.status === 'approved') {
            console.log('Update user kyc_status to approved');
        }
        return saved;
    }
    async getPendingKyc(page = 1, limit = 20) {
        return this.kycRepository.find({
            where: { status: 'pending' },
            relations: ['user'],
            take: limit,
            skip: (page - 1) * limit,
        });
    }
};
exports.KycService = KycService;
exports.KycService = KycService = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, typeorm_1.InjectRepository)(kyc_record_entity_1.KycRecord)),
    __metadata("design:paramtypes", [typeorm_2.Repository])
], KycService);
//# sourceMappingURL=kyc.service.js.map