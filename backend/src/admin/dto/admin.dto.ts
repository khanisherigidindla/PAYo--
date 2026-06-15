import { IsEmail, IsString, MinLength, IsEnum, IsOptional, IsUUID, IsNumber } from 'class-validator';

export class AdminLoginDto {
  @IsEmail()
  email: string;

  @IsString()
  @MinLength(6)
  password: string;
}

export class UpdateKycDto {
  @IsEnum(['approved', 'rejected', 'resubmit'])
  status: string;

  @IsOptional()
  notes: string;
}

export class ListQueryDto {
  @IsOptional()
  @IsNumber()
  page: number = 1;

  @IsOptional()
  @IsNumber()
  limit: number = 20;
}

