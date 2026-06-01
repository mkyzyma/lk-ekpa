import { Module } from '@nestjs/common';
import { PassportModule } from '@nestjs/passport';
import { TypeOrmModule } from '@nestjs/typeorm';
import { DepositModule } from '@src/deposit/deposit.module';
import { LoanModule } from '@src/loan/loan.module';
import { LoanService } from '@src/loan/loan.service';
import { MemberModule } from '@src/member/member.module';
import { MemberMobAppTokenService } from '@src/member/memberMobAppToken.service';
import { PersistentModule } from '@src/persistent/persistent.module';

import { Notify } from './entities';
import { NotificationController } from './notification.controller';
import { NotifyService } from './notify.service';

@Module({
  imports: [
    TypeOrmModule.forFeature([Notify], 'export'),
    PassportModule.register({ defaultStrategy: 'jwt' }),
    MemberModule,
    LoanModule,
    DepositModule,
    PersistentModule,
  ],
  exports: [NotifyService],
  providers: [NotifyService],
  controllers: [NotificationController],
})
export class NotifyModule {}
