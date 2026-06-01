import { forwardRef, Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { AppNewsModule } from '@src/app-news/appNews.module';
import { LoanRequestModule } from '@src/loan-request/loan-request.module';
import { LoanModule } from '@src/loan/loan.module';
import { MemberModule } from '@src/member/member.module';
import { MessageProducerModule } from '@src/messageProducer/messageProducer.module';
import { NewsModule } from '@src/news/news.module';
import { FileService } from '@src/notify/file.service';
import { NotifyModule } from '@src/notify/notify.module';
// import { PushNotificationService } from '@src/push-notification/push-notification.service';
import { PushNotificationProducerModule } from '@src/pushNotificationProducer/pushNotificationProducer.module';
import { StatisticsModule } from '@src/statistics/statistics.module';
import { VisitorsService } from '@src/statistics/visitors.servise';
import { AuthAdminModule } from '../auth/authAdmin.module';
import { User } from './entities/user.entity';
import { UserController } from './user.controller';
import { UserService } from './user.service';

@Module({
  imports: [
    TypeOrmModule.forFeature([User], 'export'),
    MemberModule,
    StatisticsModule,
    NotifyModule,
    LoanRequestModule,
    NewsModule,
    LoanModule,
    AppNewsModule,
    PushNotificationProducerModule,
    MessageProducerModule,
    forwardRef(() => AuthAdminModule),
  ],
  controllers: [UserController],
  exports: [UserService],
  providers: [UserService /*PushNotificationService*/],
})
export class UserModule {}
