import {
  Column,
  Entity,
  Index,
  JoinColumn,
  JoinTable,
  ManyToMany,
  ManyToOne,
  OneToMany,
  PrimaryGeneratedColumn,
} from 'typeorm';
import {
  IsArray,
  IsBoolean,
  IsDate,
  IsDecimal,
  IsInt,
  IsNotEmpty,
  IsObject,
  IsOptional,
  IsString,
  MaxLength,
  ValidateNested,
} from 'class-validator';
import { Type } from 'class-transformer';

import {
  LoanPledge,
  Member,
} from '../../entities';

import {
  LoanShare,
} from './loan-share.entity';

@Entity('loan')
@Index('index_loan_id', ['id'])
@Index('index_loan_member', ['member'])
@Index('index_loan_created_at', ['createdAt'])
export class Loan {
  @PrimaryGeneratedColumn()
  id: number;

  @Column('int', { name: 'contract_number', nullable: true })
  contractNumber: string;

  @IsObject()
  @Type(() => Member)
  @ValidateNested()
  @ManyToOne(() => Member, (x) => x.loans)
  @JoinColumn({ name: 'member_id' })
  member: Promise<Member>;

  @IsNotEmpty()
  @IsString()
  @MaxLength(200)
  @Column('text', { default: 'Займ' })
  description: string;

  @IsDecimal()
  @Column('real')
  amount: number;

  @IsDecimal()
  @Column('real', { name: 'interest_rate' })
  interestRate: number;

  @IsDate()
  @Column('timestamp with time zone', { name: 'expiration_date' })
  expirationDate: Date;

  @IsInt()
  @Column('int')
  duration: number;

  @IsDecimal()
  @Column('real')
  remains: number;

  @IsDate()
  @Column('timestamp with time zone', { name: 'payment_date' })
  paymentDate: Date;

  @IsDecimal()
  @Column('real', { name: 'payment_debt_main' })
  paymentDebtMain: number;

  @IsDecimal()
  @Column('real', { name: 'payment_debt_percent' })
  paymentDebtPercent: number;

  @IsDecimal()
  @Column('real', { name: 'payment_main' })
  paymentMain: number;

  @IsDecimal()
  @Column('real', { name: 'payment_percent' })
  paymentPercent: number;
// ******
@IsInt()
@Column('int', { name: 'delay', nullable: true  })
delay: number;

  @IsDate()
  @Column('timestamp with time zone', { name: 'last_fact_payment_date', nullable: true  })
  dateOfLoanCurrent: Date;

  @IsInt()
  @Column('int', { name: 'grace_id', nullable: true  })
  graceId: number;

  @IsInt()
  @Column('int', { name: 'calc_type'})
  calcType: number;

  @IsDate()
  @Column('timestamp with time zone', { name: 'grace_end_date', nullable: true  })
  graceEndDate: Date;

  @IsDecimal()
  @Column('real', { name: 'grace_rate', nullable: true  })
  graceRate: number;
// ****
  @IsArray()
  @Type(() => Member)
  @ValidateNested()
  @ManyToMany(() => Member, (x) => x.guaranties)
  @JoinTable({
    name: 'loan_guarantee',
    joinColumn: {
      name: 'loan_id',
      referencedColumnName: 'id',
    },
    inverseJoinColumn: {
      name: 'guarantee_id',
      referencedColumnName: 'id',
    },
  })
  guarantors?: Promise<Member[]>;

  @IsArray()
  @Type(() => LoanPledge)
  @ValidateNested({ each: true })
  @OneToMany(() => LoanPledge, (x) => x.loan)
  pledges?: Promise<LoanPledge[]>;

  @IsArray()
  @Type(() => LoanShare)
  @OneToMany(() => LoanShare, (x) => x.loan)
  shares?: Promise<LoanShare[]>;

  @IsDate()
  @Column('timestamp with time zone', { name: 'created_at' })
  createdAt: Date;

  @IsOptional()
  @IsDate()
  @Column('timestamp with time zone', { nullable: true, name: 'expired_at' })
  expiredAt?: Date;
}
