import { Repository } from 'typeorm';
import { AdminUser } from './entities/admin-user.entity';
export declare class AdminAuthService {
    private adminRepository;
    constructor(adminRepository: Repository<AdminUser>);
    validateAdmin(email: string, pass: string): Promise<any>;
    generateAdminToken(payload: any): string;
}
