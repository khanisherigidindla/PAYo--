import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { JwtModule } from '@nestjs/jwt';
import { PassportModule } from '@nestjs/passport';

import { AdminAuthController } from './admin-auth.controller';
import { AdminController } from './admin.controller';
import { AdminAuthService } from './admin-auth.service';
import { AdminJwtStrategy } from './strategies/admin-jwt.strategy';
import { AdminUser } from './entities/admin-user.entity';
import { KycModule } from '../kyc/kyc.module';
import { WalletModule } from '../wallet/wallet.module';

@Module({
  imports: [
    TypeOrmModule.forFeature([AdminUser]),
    PassportModule,
    JwtModule.register({
      secret: process.env.ADMIN_JWT_SECRET!,
      signOptions: { expiresIn: '24h' },
    }),
    KycModule,
    WalletModule,
  ],
  controllers: [AdminAuthController, AdminController],
  providers: [AdminAuthService, AdminJwtStrategy],
})
export class AdminModule {}

