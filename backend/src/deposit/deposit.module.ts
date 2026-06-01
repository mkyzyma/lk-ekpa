import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { PassportModule } from '@nestjs/passport';

import { Deposit, DepositShare } from '../entities';
import { DepositService } from './deposit.service';
import { DepositController } from './deposit.controller';
import { DepositRateService } from './deposit-rate.service';
import { DepositRate } from './entities';
import { PersistentModule } from '@src/persistent/persistent.module';

@Module({
  imports: [
    TypeOrmModule.forFeature([Deposit, DepositShare, DepositRate], 'export'),
    PersistentModule,
    PassportModule.register({ defaultStrategy: 'jwt' }),
  ],
  controllers: [DepositController],
  exports: [DepositService],
  providers: [DepositService, DepositRateService],
})
export class DepositModule {}
