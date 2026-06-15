import { Injectable, UnauthorizedException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import * as bcrypt from 'bcryptjs';
import * as jwt from 'jsonwebtoken';
import { AdminUser } from './entities/admin-user.entity';

@Injectable()
export class AdminAuthService {
  constructor(
    @InjectRepository(AdminUser)
    private adminRepository: Repository<AdminUser>,
  ) {}

  async validateAdmin(email: string, pass: string): Promise<any> {
    const admin = await this.adminRepository.findOne({ where: { email } });
    if (admin && bcrypt.compareSync(pass, admin.passwordHash)) {
      const { passwordHash, ...result } = admin;
      return result;
    }
    return null;
  }

  generateAdminToken(payload: any) {
    return jwt.sign(payload, process.env.ADMIN_JWT_SECRET!, { expiresIn: '24h' });
  }
}

