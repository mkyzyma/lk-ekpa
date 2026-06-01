import {
  Column,
  Entity,
  Index,
  JoinColumn,
  ManyToOne,
  PrimaryGeneratedColumn,
} from 'typeorm';
import {
  IsDate,
  IsDecimal,
  IsNotEmpty,
  IsObject,
  IsOptional,
  ValidateNested,
} from 'class-validator';
import { Type } from 'class-transformer';

import { Loan } from '../../entities';

@Entity('loan_share')
@Index('index_loan_share_id', ['id'])
@Index('index_loan_share_loan', ['loan'])
@Index('index_loan_share_created_at', ['createdAt'])
export class LoanShare {
  @PrimaryGeneratedColumn()
  id: number;

  @IsObject()
  @Type(() => Loan)
  @ValidateNested()
  @ManyToOne(() => Loan, (x) => x.shares)
  @JoinColumn({ name: 'loan_id' })
  loan: Loan;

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
