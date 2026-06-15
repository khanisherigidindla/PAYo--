import { Controller, Get, UseGuards, Req, Post, Body } from '@nestjs/common';
import { ApiTags, ApiBearerAuth, ApiOperation } from '@nestjs/swagger';

import { ReferralService } from './referral.service';
import { JwtAuthGuard } from '../common/guards/auth.guard';

@ApiTags('referral')
@ApiBearerAuth()
@Controller('referral')
@UseGuards(JwtAuthGuard)
export class ReferralController {
  constructor(private referralService: ReferralService) {}

  @Get('code')
  @ApiOperation({ summary: 'Get my referral code' })
  async getCode(@Req() req: any) {
    return { code: await this.referralService.generateReferralCode(req.user.userId) };
  }

  @Get('summary')
  @ApiOperation({ summary: 'Get referral summary' })
  async getSummary(@Req() req: any) {
    return this.referralService.getReferralSummary(req.user.userId);
  }

  @Post('add')
  @ApiOperation({ summary: 'Add referral (optional)' })
  async addReferral(@Req() req: any, @Body('referrerCode') referrerCode: string) {
    await this.referralService.addReferral(referrerCode, req.user.userId);
    return { message: 'Referral tracked' };
  }
}

