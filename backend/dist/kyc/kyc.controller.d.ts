import { KycService } from './kyc.service';
import { SubmitKycDto } from './dto/kyc.dto';
export declare class KycController {
    private kycService;
    constructor(kycService: KycService);
    submit(files: {
        documentFront?: Express.Multer.File[];
        documentBack?: Express.Multer.File[];
        selfie?: Express.Multer.File[];
    }, dto: SubmitKycDto): Promise<import("./entities/kyc-record.entity").KycRecord>;
    getStatus(dto: any): Promise<import("./entities/kyc-record.entity").KycRecord | {
        status: "pending";
    }>;
}
