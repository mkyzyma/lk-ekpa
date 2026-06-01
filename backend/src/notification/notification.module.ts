import { Module } from '@nestjs/common';
import { PassportModule } from '@nestjs/passport';
import { TypeOrmModule } from '@nestjs/typeorm';

import { Notification } from '../entities';
import { NotificationService } from './notification.service';

@Module({
  imports: [
    TypeOrmModule.forFeature([
      Notification,
    ], 'export'),
    PassportModule.register({ defaultStrategy: 'jwt' }),
  ],
  exports: [NotificationService],
  providers: [NotificationService],
})
export class NotificationModule {
}
