import { IsDate, IsDecimal, IsInt, IsNotEmpty, IsNumber } from 'class-validator';
import { Column, CreateDateColumn, Entity, PrimaryGeneratedColumn} from 'typeorm';

@Entity('loan_requests')
export class LoanRequests {
  @PrimaryGeneratedColumn()
  id: number;

  @IsNotEmpty()
  @IsInt()
  @Column({})
  member_id: number

  @IsNotEmpty()
  @Column()
  display_name: string;

  @IsNotEmpty()
  @Column({default: 'sended'})
  request_status: string;

  @IsDecimal()
  @IsNotEmpty()
  @Column('real', {})
  summ: number;

  @IsDecimal()
  @IsNotEmpty()
  @Column('real', {})
  rate: number;

  @IsInt()
  @IsNotEmpty()
  @Column({})
  period: number;

  @IsDate()
  @Column('date', { name: 'date_start_loan'})
  dateStartLoan: Date;

  @IsDecimal()
  @Column('real', {nullable: true})
  graceRate: number;

  @Column('text', {nullable: true})
  guarantors: string

  @Column('text', {nullable: true})
  message: string

  @IsDate()
  @CreateDateColumn()
  created_at: Date;

}
