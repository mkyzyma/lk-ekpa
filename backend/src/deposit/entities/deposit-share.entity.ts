import {
  IsDate,
  IsDecimal,
  IsNotEmpty,
  IsObject,
  IsOptional,
  ValidateNested,
} from 'class-validator';
import { Type } from 'class-transformer';
import {
  Index,
  Column,
  Entity,
  PrimaryGeneratedColumn,
  ManyToOne,
  JoinColumn,
} from 'typeorm';

import { Deposit } from '../../entities';

@Entity('deposit_share')
@Index('index_deposit_share_id', ['id'])
@Index('index_deposit_share_deposit', ['deposit'])
@Index('index_deposit_share_created_at', ['createdAt'])
export class DepositShare {
  @PrimaryGeneratedColumn()
  id: number;

  @IsObject()
  @Type(() => Deposit)
  @ValidateNested()
  @ManyToOne(() => Deposit, (x) => x.shares)
  @JoinColumn({ name: 'deposit_id' })
  deposit: Deposit;

  @IsDecimal()
  @Column('real')
  amount: number;

  @IsDate()
  @Column('timestamp with time zone', { name: 'created_at' })
  createdAt: Date;

  @IsOptional()
  @IsNotEmpty()
  @IsDate()
  @Column('timestamp with time zone', { nullable: true, name: 'expired_at' })
  expiredAt?: Date;
}
