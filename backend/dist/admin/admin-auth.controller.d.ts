import { AdminAuthService } from './admin-auth.service';
import { AdminLoginDto } from './dto/admin.dto';
export declare class AdminAuthController {
    private adminAuthService;
    constructor(adminAuthService: AdminAuthService);
    login(dto: AdminLoginDto): Promise<{
        access_token: string;
    }>;
}
