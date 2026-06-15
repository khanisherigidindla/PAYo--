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
exports.ReferralService = void 0;
const common_1 = require("@nestjs/common");
const typeorm_1 = require("@nestjs/typeorm");
const typeorm_2 = require("typeorm");
const referral_entity_1 = require("./entities/referral.entity");
const user_entity_1 = require("../auth/entities/user.entity");
let ReferralService = class ReferralService {
    constructor(referralRepository, userRepository) {
        this.referralRepository = referralRepository;
        this.userRepository = userRepository;
    }
    async generateReferralCode(userId) {
        let user = await this.userRepository.findOne({ where: { id: userId } });
        if (!user.referralCode) {
            const code = 'REF' + Math.random().toString(36).substring(2, 8).toUpperCase();
            user.referralCode = code;
            await this.userRepository.save(user);
        }
        return user.referralCode;
    }
    async getReferralSummary(userId) {
        const referrals = await this.referralRepository.find({
            where: { referrerId: userId },
        });
        const totalReferees = referrals.length;
        const rewarded = referrals.filter(r => r.rewardPaid).length;
        const totalReward = 0;
        return {
            totalReferees,
            rewarded,
            totalReward,
        };
    }
    async addReferral(referrerCode, refereeId) {
        const referrer = await this.userRepository.findOne({ where: { referralCode: referrerCode } });
        if (!referrer || referrer.id === refereeId)
            return;
        const existing = await this.referralRepository.findOne({
            where: { referrerId: referrer.id, refereeId },
        });
        if (existing)
            return;
        const referral = this.referralRepository.create({
            referrerId: referrer.id,
            refereeId,
        });
        await this.referralRepository.save(referral);
    }
};
exports.ReferralService = ReferralService;
exports.ReferralService = ReferralService = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, typeorm_1.InjectRepository)(referral_entity_1.Referral)),
    __param(1, (0, typeorm_1.InjectRepository)(user_entity_1.User)),
    __metadata("design:paramtypes", [typeorm_2.Repository,
        typeorm_2.Repository])
], ReferralService);
//# sourceMappingURL=referral.service.js.map