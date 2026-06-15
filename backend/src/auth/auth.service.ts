import { Injectable, ConflictException, BadRequestException, UnauthorizedException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import * as bcrypt from 'bcryptjs';
import * as jwt from 'jsonwebtoken';
import { User } from './entities/user.entity';
import { RegisterDto, VerifyOtpDto, LoginDto, SetPinDto } from './dto/auth.dto';

@Injectable()
export class AuthService {
  private otpStore = new Map<string, { otp: string; expiry: number; attempts: number }>();
  private readonly OTP_LENGTH = 6;
  private readonly OTP_EXPIRY = 5 * 60 * 1000; // 5 min
  private readonly MAX_ATTEMPTS = 5;

  constructor(
    @InjectRepository(User)
    private userRepository: Repository<User>,
  ) {}

  async register(dto: RegisterDto) {
    const existingUser = await this.userRepository.findOne({ where: { mobileNumber: dto.mobileNumber } });
    if (existingUser) {
      throw new ConflictException('User already registered');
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

    // In prod, send SMS via Twilio/Nexmo
    console.log(`OTP for ${dto.mobileNumber}: ${otp}`); // Mock SMS

    return { message: 'OTP sent to mobile' };
  }

  async verifyOtp(dto: VerifyOtpDto) {
    const otpData = this.otpStore.get(dto.mobileNumber);
    if (!otpData || Date.now() > otpData.expiry) {
      throw new UnauthorizedException('OTP expired or invalid');
    }

    if (otpData.attempts >= this.MAX_ATTEMPTS) {
      throw new BadRequestException('Max OTP attempts exceeded');
    }

    if (otpData.otp !== dto.otp) {
      otpData.attempts++;
      this.otpStore.set(dto.mobileNumber, otpData);
      throw new UnauthorizedException('Invalid OTP');
    }

    // OTP valid, clear store
    this.otpStore.delete(dto.mobileNumber);

    return { verified: true };
  }

  async login(dto: LoginDto) {
    await this.verifyOtp(dto); // Validates OTP & user exists

    const user = await this.userRepository.findOne({ where: { mobileNumber: dto.mobileNumber } });
    if (!user) throw new UnauthorizedException('User not found');

    const payload = { sub: user.id, mobileNumber: user.mobileNumber };
    const token = jwt.sign(payload, process.env.JWT_SECRET!, { expiresIn: process.env.JWT_EXPIRES });

    return {
      access_token: token,
      userId: user.id,
    };
  }

  async setPin(userId: string, dto: SetPinDto) {
    if (dto.pin !== dto.confirmPin) {
      throw new BadRequestException('PINs do not match');
    }

    const hashedPin = await bcrypt.hash(dto.pin, 12);

    await this.userRepository.update(userId, { pinHash: hashedPin });
    return { message: 'PIN set successfully' };
  }

  async verifyPin(userId: string, pin: string): Promise<boolean> {
    const user = await this.userRepository.findOne({ where: { id: userId } });
    if (!user?.pinHash) return false;

    return bcrypt.compare(pin, user.pinHash);
  }

  private generateOtp(): string {
    return Math.floor(100000 + Math.random() * 900000).toString();
  }
}

