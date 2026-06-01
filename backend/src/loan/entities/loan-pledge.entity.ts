import {
  IsObject,
  ValidateNested,
} from 'class-validator';
import {
  Entity,
  Index,
  JoinColumn,
  ManyToOne,
  PrimaryGeneratedColumn,
} from 'typeorm';

import { Loan } from '../../entities';

@Entity('loan_pledge')
@Index('index_loan_pledge_id', ['id'])
@Index('index_loan_pledge_loan', ['loan'])
export class LoanPledge {
  @PrimaryGeneratedColumn()
  id: number;

  @IsObject()
  @ValidateNested()
  @ManyToOne(() => Loan, (x) => x.pledges)
  @JoinColumn({ name: 'loan_id' })
  loan: Loan;
}
