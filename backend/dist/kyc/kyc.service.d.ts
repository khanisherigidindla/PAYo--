import { Repository } from 'typeorm';
import { KycRecord } from './entities/kyc-record.entity';
import { UpdateKycStatusDto } from './dto/kyc.dto';
export declare class KycService {
    private kycRepository;
    constructor(kycRepository: Repository<KycRecord>);
    submitKyc(userId: string, files: any): Promise<KycRecord>;
    getStatus(userId: string): Promise<KycRecord | {
        status: "pending";
    }>;
    updateStatus(kycId: string, dto: UpdateKycStatusDto, adminId: string): Promise<KycRecord>;
    getPendingKyc(page?: number, limit?: number): Promise<KycRecord[]>;
}
