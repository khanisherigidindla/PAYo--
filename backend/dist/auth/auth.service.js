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
exports.AuthService = void 0;
const common_1 = require("@nestjs/common");
const typeorm_1 = require("@nestjs/typeorm");
const typeorm_2 = require("typeorm");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const user_entity_1 = require("./entities/user.entity");
let AuthService = class AuthService {
    constructor(userRepository) {
        this.userRepository = userRepository;
        this.otpStore = new Map();
        this.OTP_LENGTH = 6;
        this.OTP_EXPIRY = 5 * 60 * 1000;
        this.MAX_ATTEMPTS = 5;
    }
    async register(dto) {
        const existingUser = await this.userRepository.findOne({ where: { mobileNumber: dto.mobileNumber } });
        if (existingUser) {
            throw new common_1.ConflictException('User already registered');
        }
        const user = this.userRepository.create({
            mobileNumber: dto.mobileNumber,
            referralCode: dto.referralCode,
        });
        await this.userRepository.save(user);
        const otp = this.generateOtp();
        this.otpStore.set(dto.mobileNumber, {
            otp,
            expiry: Date.now() + this.OTP_EXPIRY,
            attempts: 0,
        });
        console.log(`OTP for ${dto.mobileNumber}: ${otp}`);
        return { message: 'OTP sent to mobile' };
    }
    async verifyOtp(dto) {
        const otpData = this.otpStore.get(dto.mobileNumber);
        if (!otpData || Date.now() > otpData.expiry) {
            throw new common_1.UnauthorizedException('OTP expired or invalid');
        }
        if (otpData.attempts >= this.MAX_ATTEMPTS) {
            throw new common_1.BadRequestException('Max OTP attempts exceeded');
        }
        if (otpData.otp !== dto.otp) {
            otpData.attempts++;
            this.otpStore.set(dto.mobileNumber, otpData);
            throw new common_1.UnauthorizedException('Invalid OTP');
        }
        this.otpStore.delete(dto.mobileNumber);
        return { verified: true };
    }
    async login(dto) {
        await this.verifyOtp(dto);
        const user = await this.userRepository.findOne({ where: { mobileNumber: dto.mobileNumber } });
        if (!user)
            throw new common_1.UnauthorizedException('User not found');
        const payload = { sub: user.id, mobileNumber: user.mobileNumber };
        const token = jwt.sign(payload, process.env.JWT_SECRET, { expiresIn: process.env.JWT_EXPIRES });
        return {
            access_token: token,
            userId: user.id,
        };
    }
    async setPin(userId, dto) {
        if (dto.pin !== dto.confirmPin) {
            throw new common_1.BadRequestException('PINs do not match');
        }
        const hashedPin = await bcrypt.hash(dto.pin, 12);
        await this.userRepository.update(userId, { pinHash: hashedPin });
        return { message: 'PIN set successfully' };
    }
    async verifyPin(userId, pin) {
        const user = await this.userRepository.findOne({ where: { id: userId } });
        if (!user?.pinHash)
            return false;
        return bcrypt.compare(pin, user.pinHash);
    }
    generateOtp() {
        return Math.floor(100000 + Math.random() * 900000).toString();
    }
};
exports.AuthService = AuthService;
exports.AuthService = AuthService = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, typeorm_1.InjectRepository)(user_entity_1.User)),
    __metadata("design:paramtypes", [typeorm_2.Repository])
], AuthService);
//# sourceMappingURL=auth.service.js.map