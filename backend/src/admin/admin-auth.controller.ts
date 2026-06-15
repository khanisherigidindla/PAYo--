import { Controller, Post, Body } from '@nestjs/common';
import { ApiTags, ApiOperation, ApiResponse } from '@nestjs/swagger';

import { AdminAuthService } from './admin-auth.service';
import { AdminLoginDto } from './dto/admin.dto';

@ApiTags('admin-auth')
@Controller('admin/login')
export class AdminAuthController {
  constructor(private adminAuthService: AdminAuthService) {}

  @Post()
  @ApiOperation({ summary: 'Admin login' })
  async login(@Body() dto: AdminLoginDto) {
    const admin = await this.adminAuthService.validateAdmin(dto.email, dto.password);
    if (!admin) {
      throw new UnauthorizedException('Invalid credentials');
    }

    const token = this.adminAuthService.generateAdminToken({ sub: admin.id, email: admin.email });
    return { access_token: token };
  }
}

