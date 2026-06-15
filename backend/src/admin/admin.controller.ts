import { Controller, Get, Put, Param, Body, UseGuards, Query } from '@nestjs/common';
import { ApiTags, ApiBearerAuth, ApiOperation, ApiParam } from '@nestjs/swagger';

import { AdminGuard } from './guards/admin.guard';
import { UpdateKycDto, ListQueryDto } from './dto/admin.dto';
import { KycService } from '../kyc/kyc.service';
import { WalletService } from '../wallet/wallet.service';
import { AuthService } from '../auth/auth.service';  // For users

@ApiTags('admin')
@ApiBearerAuth()
@Controller('admin')
@UseGuards(AdminGuard)
export class AdminController {
  constructor(
    private kycService: KycService,
    private walletService: WalletService,
    private authService: AuthService,
  ) {}

  @Get('users')
  @ApiOperation({ summary: 'List users' })
  async listUsers(@Query() query: ListQueryDto) {
    // Stub - use user repo later
    return { total: 10, page: query.page, data: [] };
  }

  @Put('kyc/:id/approve')
  @ApiOperation({ summary: 'Approve KYC' })
  async approveKyc(@Param('id') id: string, @Body() dto: UpdateKycDto) {
    return this.kycService.updateStatus(id, dto, 'admin-id-stub');
  }

  @Put('wallet/:userId/freeze')
  @ApiOperation({ summary: 'Freeze wallet' })
  async freezeWallet(@Param('userId') userId: string) {
    this.walletService.freezeWallet(userId, 'admin-id-stub');
    return { message: 'Wallet frozen' };
  }

  @Get('dashboard')
  @ApiOperation({ summary: 'Admin dashboard stats' })
  async dashboard() {
    return {
      totalUsers: 100,
      totalTransactions: 500,
      totalVolume: 10000,
    };
  }

  @Get('transactions')
  @ApiOperation({ summary: 'All transactions' })
  async allTransactions(@Query() query: ListQueryDto) {
    // Stub
    return [];
  }
}

