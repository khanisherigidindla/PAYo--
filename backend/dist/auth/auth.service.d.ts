import { Repository } from 'typeorm';
import { User } from './entities/user.entity';
import { RegisterDto, VerifyOtpDto, LoginDto, SetPinDto } from './dto/auth.dto';
export declare class AuthService {
    private userRepository;
    private otpStore;
    private readonly OTP_LENGTH;
    private readonly OTP_EXPIRY;
    private readonly MAX_ATTEMPTS;
    constructor(userRepository: Repository<User>);
    register(dto: RegisterDto): Promise<{
        message: string;
    }>;
    verifyOtp(dto: VerifyOtpDto): Promise<{
        verified: boolean;
    }>;
    login(dto: LoginDto): Promise<{
        access_token: never;
        userId: string;
    }>;
    setPin(userId: string, dto: SetPinDto): Promise<{
        message: string;
    }>;
    verifyPin(userId: string, pin: string): Promise<boolean>;
    private generateOtp;
}
