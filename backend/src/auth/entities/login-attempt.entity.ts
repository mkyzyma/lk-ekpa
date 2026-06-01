import {
  Column,
  Entity,
  Index,
  PrimaryGeneratedColumn,
} from 'typeorm';

import {
  IsDate,
  IsIP,
  IsNumber,
} from 'class-validator';

@Entity('login_attempt')
@Index('index_login_attempt_member_id', ['memberID'])
// @Index('index_login_attempt_created', ['memberID', 'createdAt'])
// @Index('index_login_attempt_expired', ['memberID', 'expiredAt'])
export class LoginAttempt {
  @IsNumber()
  @PrimaryGeneratedColumn({ type: 'int' })
  id: number;

  @IsNumber()
  @Column('int', { name: 'member_id' })
  memberID: number;

  @IsIP('4')
  @Column('text')
  ip: string;

  @IsDate()
  @Column('timestamp with time zone', { name: 'created_at' })
  createdAt: Date;

  @IsDate()
  @Column('timestamp with time zone', { name: 'expired_at', nullable: true })
  expiredAt: Date;
}
