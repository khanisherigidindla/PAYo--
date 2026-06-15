export declare class RegisterDto {
    mobileNumber: string;
    referralCode?: string;
}
export declare class VerifyOtpDto {
    mobileNumber: string;
    otp: string;
}
export declare class LoginDto {
    mobileNumber: string;
    otp: string;
}
export declare class SetPinDto {
    pin: string;
    confirmPin: string;
}
export declare class PinVerificationDto {
    pin: string;
}
