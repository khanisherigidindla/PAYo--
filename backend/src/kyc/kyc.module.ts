import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { MulterModule } from '@nestjs/platform-express';

import { KycController } from './kyc.controller';
import { KycService } from './kyc.service';
import { KycRecord } from './entities/kyc-record.entity';

@Module({
  imports: [
    TypeOrmModule.forFeature([KycRecord]),
    MulterModule.register({
      dest: './uploads/kyc',
    }),
  ],
  controllers: [KycController],
  providers: [KycService],
})
export class KycModule {}

