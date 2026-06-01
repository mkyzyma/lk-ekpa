import { BullModule } from '@nestjs/bull';
import { Module } from '@nestjs/common';
import { PassportModule } from '@nestjs/passport';
import { TypeOrmModule } from '@nestjs/typeorm';
import { LoanModule } from '@src/loan/loan.module';
import { MemberModule } from '@src/member/member.module';
import { NotifyModule } from '@src/notify/notify.module';
import { NotifyService } from '@src/notify/notify.service';
import { PushNotificationService } from '@src/push-notification/push-notification.service';
import { D7NetworkService, SendPulseService } from '@src/services';
import { PushNotificationProcessor } from './pushNotification.processor';
import { PushNotificationProducerService } from './pushNotificationProducer.service';

@Module({
  imports: [
    BullModule.registerQueue({
      name: 'push-queue',
    }),
    NotifyModule,
    LoanModule,
  ],
  exports: [PushNotificationProducerService],
  providers: [
    PushNotificationProducerService,
    PushNotificationProcessor,
    PushNotificationService,
  ],
  controllers: [],
})
export class PushNotificationProducerModule {}
