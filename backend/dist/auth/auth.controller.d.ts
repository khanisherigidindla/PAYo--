import { AuthService } from './auth.service';
import { RegisterDto, VerifyOtpDto, LoginDto, SetPinDto } from './dto/auth.dto';
export declare class AuthController {
    private authService;
    constructor(authService: AuthService);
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
    setPin(req: any, dto: SetPinDto): Promise<{
        message: string;
    }>;
}
