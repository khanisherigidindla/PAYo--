import { IsString, IsPhoneNumber, IsNotEmpty, MinLength, IsOptional, IsInt } from 'class-validator';

export class RegisterDto {
  @IsPhoneNumber()
  mobileNumber: string;

  @IsOptional()
  @IsString()
  referralCode?: string;
}

export class VerifyOtpDto {
  @IsPhoneNumber()
  mobileNumber: string;

  @IsString()
  @IsNotEmpty()
  otp: string;
}

export class LoginDto {
  @IsPhoneNumber()
  mobileNumber: string;

  @IsString()
  @IsNotEmpty()
  otp: string;
}

export class SetPinDto {
  @IsString()
  @MinLength(6)
  @IsNotEmpty()
  pin: string;

  @IsString()
  @MinLength(6)
  @IsNotEmpty()
  confirmPin: string;
}

export class PinVerificationDto {
  @IsString()
  @MinLength(6)
  pin: string;
}

