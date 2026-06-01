import {
  Column,
  Entity,
  Index,
  PrimaryGeneratedColumn,
} from 'typeorm';

import {
  IsBoolean,
  IsDate,
  IsNumber,
} from 'class-validator';

@Entity('refresh_token')
@Index('index_refresh_token_id', ['id'])
@Index('index_refresh_token_member_id', ['memberID'])
export class RefreshToken {
  @PrimaryGeneratedColumn()
  id: number;

  @IsNumber()
  @Column('int', { name: 'member_id' })
  memberID: number;

  @IsBoolean()
  @Column('bool', { default: false, name: 'is_revoked' })
  isRevoked: boolean;

  @IsDate()
  @Column('timestamp with time zone', { name: 'expired_at' })
  expires: Date;
}
