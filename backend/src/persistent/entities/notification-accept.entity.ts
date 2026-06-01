import {
  Column,
  Entity,
  Index,
  PrimaryColumn,
} from 'typeorm';

import {
  IsNumber,
} from 'class-validator';

@Entity('notification_accept')
@Index('index_notification_accept_id', ['id'])
@Index('index_notification_accept_member_id', ['memberID'])
export class NotificationAccept {
  @IsNumber()
  @PrimaryColumn({ type: 'int' })
  id: number; // Связь один к одному с сущностью Notification

  @IsNumber()
  @Column('int', { name: 'member_id' })
  memberID: number;
}
