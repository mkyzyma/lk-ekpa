import {
  Column, Entity, Index, JoinTable, ManyToMany, OneToMany, PrimaryGeneratedColumn,
} from 'typeorm';
import {
  IsArray,
  IsBoolean,
  IsDate,
  IsNotEmpty, IsOptional, MaxLength, ValidateNested,
} from 'class-validator';
import { Type } from 'class-transformer';

import {
  Loan,
  Deposit,
  Notification,
} from '../../entities';

@Entity('member')
@Index('index_member_id', ['id'])
@Index('index_member_phone', ['phone'])
export class Member {
  @PrimaryGeneratedColumn()
  id: number;

  // @Matches(/^d+$/)
  @IsOptional()
  @IsNotEmpty()
  @MaxLength(11)
  @Column('text', { nullable: true, select: false })
  phone?: string;

  @IsOptional()
  @IsNotEmpty()
  @MaxLength(5)
  @Column('text', { nullable: true, name: 'phone_verification_code', select: false })
  phoneVerificationCode?: string;

  @IsDate()
  @Column('timestamp with time zone', { nullable: true, name: 'phone_verification_expiration_date', select: false })
  phoneVerificationExpirationDate?: Date;

  @IsNotEmpty()
  @MaxLength(50)
  @Column('text', { name: 'first_name' })
  firstName: string;

  @IsNotEmpty()
  @MaxLength(50)
  @Column('text', { name: 'display_name' })
  displayName: string;

  @IsDate()
  @IsOptional()
  @Column('timestamp with time zone', { nullable: true, name: 'join_date', select: false })
  joinDate?: Date;

  @IsArray()
  @Type(() => Loan)
  @ValidateNested({ each: true })
  @OneToMany(() => Loan, (x) => x.member)
  loans: Promise<Loan[]>;

  @IsArray()
  @Type(() => Loan)
  @ValidateNested()
  @ManyToMany(() => Loan)
  @JoinTable({
    name: 'loan_guarantee',
    joinColumn: {
      name: 'guarantee_id',
      referencedColumnName: 'id',
    },
    inverseJoinColumn: {
      name: 'loan_id',
      referencedColumnName: 'id',
    },
  })
  guaranties: Promise<Loan[]>;

  @IsArray()
  @Type(() => Deposit)
  @ValidateNested({ each: true })
  @OneToMany(() => Deposit, (x) => x.member)
  deposits: Promise<Deposit[]>;

  @IsArray()
  @Type(() => Notification)
  @ValidateNested({ each: true })
  @OneToMany(() => Notification, (x) => x.member)
  notifications: Promise<Notification[]>;

  @IsArray()
  acceptNotifications: Array<number>;

  @IsBoolean()
  acceptAgreement: boolean;
}
