import { Injectable, BadRequestException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { KycRecord } from './entities/kyc-record.entity';
import { SubmitKycDto, UpdateKycStatusDto } from './dto/kyc.dto';

@Injectable()
export class KycService {
  constructor(
    @InjectRepository(KycRecord)
    private kycRepository: Repository<KycRecord>,
  ) {}

  async submitKyc(userId: string, files: any) {
    const existing = await this.kycRepository.findOne({ where: { userId } });
    if (existing && existing.status !== 'resubmit') {
      throw new BadRequestException('KYC already submitted or approved');
    }

    const kycData = this.kycRepository.create({
      userId,
      documentFront: files.documentFront ? files.documentFront.buffer : null,
      documentBack: files.documentBack ? files.documentBack.buffer : null,
      selfie: files.selfie ? files.selfie.buffer : null,
    });

    if (!kycData.documentFront || !kycData.selfie) {
      throw new BadRequestException('Document and selfie required');
    }

    return this.kycRepository.save(kycData);
  }

  async getStatus(userId: string) {
    const latest = await this.kycRepository.findOne({
      where: { userId },
      order: { createdAt: 'DESC' },
    });
    return latest || { status: 'pending' };
  }

  async updateStatus(kycId: string, dto: UpdateKycStatusDto, adminId: string) {
    const kyc = await this.kycRepository.findOne({ where: { id: kycId } });
    if (!kyc) throw new BadRequestException('KYC record not found');

    kyc.status = dto.status;
    kyc.adminNotes = dto.adminNotes;
    kyc.reviewedBy = adminId;

    const saved = await this.kycRepository.save(kyc);

    // If approved, update user kyc_status
    if (dto.status === 'approved') {
      // Update user table - service injection needed later
      console.log('Update user kyc_status to approved');
    }

    return saved;
  }

  async getPendingKyc(page: number = 1, limit: number = 20) {
    return this.kycRepository.find({
      where: { status: 'pending' },
      relations: ['user'],
      take: limit,
      skip: (page - 1) * limit,
    });
  }
}

