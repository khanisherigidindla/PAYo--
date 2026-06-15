import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Referral } from './entities/referral.entity';
import { User } from '../auth/entities/user.entity';

@Injectable()
export class ReferralService {
  constructor(
    @InjectRepository(Referral)
    private referralRepository: Repository<Referral>,
    @InjectRepository(User)
    private userRepository: Repository<User>,
  ) {}

  async generateReferralCode(userId: string): Promise<string> {
    let user = await this.userRepository.findOne({ where: { id: userId } });
    if (!user.referralCode) {
      const code = 'REF' + Math.random().toString(36).substring(2, 8).toUpperCase();
      user.referralCode = code;
      await this.userRepository.save(user);
    }
    return user.referralCode;
  }

  async getReferralSummary(userId: string) {
    const referrals = await this.referralRepository.find({
      where: { referrerId: userId },
    });

    const totalReferees = referrals.length;
    const rewarded = referrals.filter(r => r.rewardPaid).length;
    const totalReward = 0; // Calculate from rewards table later

    return {
      totalReferees,
      rewarded,
      totalReward,
    };
  }

  async addReferral(referrerCode: string, refereeId: string) {
    const referrer = await this.userRepository.findOne({ where: { referralCode: referrerCode } });
    if (!referrer || referrer.id === refereeId) return;

    const existing = await this.referralRepository.findOne({
      where: { referrerId: referrer.id, refereeId },
    });
    if (existing) return;

    const referral = this.referralRepository.create({
      referrerId: referrer.id,
      refereeId,
    });
    await this.referralRepository.save(referral);

    // Trigger reward on events (KYC, first tx) - event emitter later
  }
}

