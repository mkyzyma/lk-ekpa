import { forwardRef, Module } from '@nestjs/common';
import { PassportModule } from '@nestjs/passport';
import { TypeOrmModule } from '@nestjs/typeorm';

import { File } from '../notify/entities/file.entity';
import { Notify } from '../notify/entities/notify.entity';
import { NotifyService } from '../notify/notify.service';
import { FileService } from '../notify/file.service';
import { StatisticsModule } from '../statistics/statistics.module';
import { LoanRequestModule } from '../loan-request/loan-request.module';
import { NewsModule } from '../news/news.module';
// import { PushNotificationService } from '../push-notification/push-notification.service';
import { MemberController } from './member.controller';
import { PersistentModule } from '../persistent/persistent.module';
import { MemberService } from '../services';
import { Deposit, Loan, Member, Notification, DepositShare } from '../entities';
import { MemberMobAppToken } from './entities';
import { MemberMobAppTokenService } from './memberMobAppToken.service';
import { AvailableFilesIOSModule } from '../availableFilesIOS/availableFilesIOS.module';
import { AppNewsModule } from '../app-news/appNews.module';
import { LoanModule } from '../loan/loan.module';
import { LoanService } from '../loan/loan.service';
import { DepositModule } from '../deposit/deposit.module';
import { AppealModule } from '../appeal/appeal.module';
import { AppealService } from '../appeal/appeal.service';
import { EmailModule } from '../email/email.module';

@Module({
  imports: [
    TypeOrmModule.forFeature(
      [
        Member,
        Notification,
        Loan,
        Deposit,
        DepositShare,
        Notify,
        File,
        MemberMobAppToken,
      ],
      'export',
    ),
    PassportModule.register({ defaultStrategy: 'jwt' }),
    PersistentModule,
    StatisticsModule,
    LoanRequestModule,
    NewsModule,
    AppNewsModule,
    AvailableFilesIOSModule,
    LoanModule,
    DepositModule,
    EmailModule,
    forwardRef(() => AppealModule),
  ],
  exports: [MemberService, FileService, MemberMobAppTokenService],
  controllers: [MemberController],
  providers: [
    MemberService,
    NotifyService,
    LoanService,
    FileService,
    MemberMobAppTokenService,
  ],
})
export class MemberModule {}
