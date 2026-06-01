import { BullModule } from '@nestjs/bull';
import { Module } from '@nestjs/common';
import { PassportModule } from '@nestjs/passport';
import { TypeOrmModule } from '@nestjs/typeorm';
import { MemberModule } from '@src/member/member.module';
import { NotifyModule } from '@src/notify/notify.module';
import { NotifyService } from '@src/notify/notify.service';
import { D7NetworkService, SendPulseService } from '@src/services';
import { MessageProcessor } from './message.processor';
import { MessageProducerController } from './messageProducer.controller';
import { MessageProducerService } from './messageProducer.service';

@Module({
  imports: [
    BullModule.registerQueue({
      name: 'message-queue',
    }),
    NotifyModule,
  ],
  exports: [MessageProducerService],
  providers: [
    MessageProducerService,
    MessageProcessor,
    D7NetworkService,
    SendPulseService,
  ],
  controllers: [MessageProducerController],
})
export class MessageProducerModule {}
