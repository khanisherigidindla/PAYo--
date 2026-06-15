import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';

import { QrController } from './qr.controller';
import { QrService } from './qr.service';
import { QrCode } from './entities/qr-code.entity';
import { WalletModule } from '../wallet/wallet.module';

@Module({
  imports: [
    TypeOrmModule.forFeature([QrCode]),
    WalletModule,
  ],
  controllers: [QrController],
  providers: [QrService],
})
export class QrModule {}

