import { Controller, Post, Body, UseGuards, Req } from '@nestjs/common';
import { ApiTags, ApiBearerAuth, ApiOperation } from '@nestjs/swagger';

import { QrService } from './qr.service';
import { JwtAuthGuard } from '../common/guards/auth.guard';

@ApiTags('qr')
@ApiBearerAuth()
@Controller('qr')
@UseGuards(JwtAuthGuard)
export class QrController {
  constructor(private qrService: QrService) {}

  @Post('generate')
  @ApiOperation({ summary: 'Generate QR for payment' })
  async generate(@Req() req: any, @Body('amount') amount?: number) {
    return this.qrService.generateQr(req.user.userId, amount);
  }

  @Post('validate')
  @ApiOperation({ summary: 'Validate scanned QR' })
  async validate(@Body('qrData') qrData: any) {
    return this.qrService.validateQr(qrData);
  }
}

