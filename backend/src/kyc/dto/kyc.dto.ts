import { IsUUID, IsEnum, IsOptional, IsBase64 } from 'class-validator';

export class SubmitKycDto {
  @IsUUID()
  userId: string;

  // Multer handles file uploads
}

export class UpdateKycStatusDto {
  @IsEnum(['approved', 'rejected', 'resubmit'])
  status: string;

  @IsOptional()
  adminNotes: string;
}

export class KycStatusDto {
  @IsUUID()
  userId: string;
}

