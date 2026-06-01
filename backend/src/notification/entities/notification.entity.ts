import {
  IsDate,
  IsString,
  IsNotEmpty,
  IsObject,
  IsOptional,
  MaxLength,
  ValidateNested,
} from 'class-validator';
import { Type } from 'class-transformer';
import {
  Column,
  Entity,
  Index,
  JoinColumn,
  ManyToOne,
  PrimaryGeneratedColumn,
} from 'typeorm';

import { Member } from '../../entities';

@Entity('notification')
@Index('index_notification_id', ['id'])
@Index('index_notification_member', ['member'])
@Index('index_notification_created_at', ['createdAt'])
export class Notification {
  @PrimaryGeneratedColumn()
  id: number;

  @IsObject()
  @Type(() => Member)
  @ValidateNested()
  @ManyToOne(() => Member, (x) => x.notifications)
  @JoinColumn({ name: 'member_id' })
  member: Member;

  @IsOptional()
  @IsString()
  @Column('text')
  kind: string;

  @IsNotEmpty()
  @MaxLength(300)
  @Column('text')
  message: string;

  @IsOptional()
  @IsNotEmpty()
  @Type(() => Member)
  @Column('text')
  sender?: string;

  @IsOptional()
  @IsNotEmpty()
  @Column('text')
  contact?: string;

  @IsDate()
  @Column('timestamp with time zone', { name: 'create_at' })
  createdAt: Date;
}
