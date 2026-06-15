import { Controller, Post, Get, Body, UseGuards, UploadedFiles, UseInterceptors, Param, Put } from '@nestjs/common';
import { FileFieldsInterceptor } from '@nestjs/platform-express';
import { ApiTags, ApiConsumes, ApiOperation, ApiBearerAuth } from '@nestjs/swagger';

import { KycService } from './kyc.service';
import { SubmitKycDto, UpdateKycStatusDto } from './dto/kyc.dto';
import { JwtAuthGuard } from '../common/guards/auth.guard';
import { User } from '../auth/entities/user.entity';  // Extract from req

@ApiTags('kyc')
@Controller('kyc')
@UseGuards(JwtAuthGuard)
export class KycController {
  constructor(private kycService: KycService) {}

  @Post('submit')
  @ApiOperation({ summary: 'Submit KYC documents' })
  @ApiConsumes('multipart/form-data')
  @UseInterceptors(FileFieldsInterceptor([
    { name: 'documentFront', maxCount: 1 },
    { name: 'documentBack', maxCount: 1 },
    { name: 'selfie', maxCount: 1 },
  ]))
  async submit(
    @UploadedFiles() files: { documentFront?: Express.Multer.File[]; documentBack?: Express.Multer.File[]; selfie?: Express.Multer.File[] },
    @Body() dto: SubmitKycDto,
  ) {
    // dto.userId from JWT req.user.userId
    return this.kycService.submitKyc(dto.userId, files);
  }

  @Get('status')
  @ApiOperation({ summary: 'Get KYC status' })
  async getStatus(@Body() dto: any) {
    return this.kycService.getStatus(dto.userId);
  }
}

