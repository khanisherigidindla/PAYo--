import { Controller, Get, UseGuards, Req } from '@nestjs/common';
import { ApiTags, ApiBearerAuth, ApiOperation } from '@nestjs/swagger';

import { WalletService } from './wallet.service';
import { JwtAuthGuard } from '../common/guards/auth.guard';

@ApiTags('wallet')
@ApiBearerAuth()
@Controller('wallet')
@UseGuards(JwtAuthGuard)
export class WalletController {
  constructor(private walletService: WalletService) {}

  @Get('details')
  @ApiOperation({ summary: 'Get wallet details' })
  async getDetails(@Req() req: any) {
    return this.walletService.getOrCreateWallet(req.user.userId);
  }
}

