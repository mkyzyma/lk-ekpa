import {
  Column,
  Entity,
  Index,
  JoinColumn,
  ManyToOne,
  OneToMany,
  PrimaryGeneratedColumn,
} from 'typeorm';
import {
  IsArray,
  IsDate,
  IsDecimal,
  IsNotEmpty,
  IsString,
  IsObject,
  IsOptional,
  ValidateNested,
} from 'class-validator';
import { Type } from 'class-transformer';

import {
  DepositShare,
  Member,
} from '../../entities';

@Entity('deposit')
@Index('index_deposit_id', ['id'])
@Index('index_deposit_member', ['member'])
@Index('index_deposit_created_at', ['createdAt'])
export class Deposit {
  @PrimaryGeneratedColumn()
  id: number;

  @Column('int', { name: 'contract_number', nullable: true })
  contractNumber: string;

  @IsDecimal()
  @Column('numeric', { name: 'amount' })
  amount: number;

  @IsString()
  @IsNotEmpty()
  @Column('text')
  description: string;

  @IsDecimal()
  @Column('real', { name: 'interest_rate' })
  interestRate: number;

  @IsDate()
  @Column('timestamp with time zone', { name: 'calculation_date' })
  calculationDate: Date;

  @IsDecimal()
  @Column('numeric', { name: 'calculation_sum', nullable: true })
  calculationSum: number;

  @IsArray()
  @Type(() => DepositShare)
  @OneToMany(() => DepositShare, (x) => x.deposit)
  shares?: Promise<DepositShare[]>;

  @IsObject()
  @Type(() => Member)
  @ValidateNested()
  @ManyToOne(() => Member, (x) => x.deposits)
  @JoinColumn({ name: 'member_id' })
  member: Member;

  @IsNotEmpty()
  @IsDate()
  @Column('timestamp with time zone', { name: 'created_at' })
  createdAt: Date;

  @IsOptional()
  @IsNotEmpty()
  @IsDate()
  @Column('timestamp with time zone', { nullable: true, name: 'expired_at' })
  expiredAt?: Date;
}
