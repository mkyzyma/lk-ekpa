import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { PassportModule } from '@nestjs/passport';

import {
  AgreementAccept,
  NotificationAccept,
} from '../entities';
import {
  NotificationAcceptService,
  AgreementAcceptService,
} from '../services';

import { NotificationController } from './notification.controller';
import { AgreementController } from './agreement.controller';

@Module({
  imports: [
    TypeOrmModule.forFeature([
      AgreementAccept,
      NotificationAccept,
    ], 'persistent'),
    PassportModule.register({ defaultStrategy: 'jwt' }),
  ],
  exports: [
    AgreementAcceptService,
    NotificationAcceptService,
  ],
  providers: [
    AgreementAcceptService,
    NotificationAcceptService,
  ],
  controllers: [AgreementController, NotificationController],
})
export class PersistentModule {}
