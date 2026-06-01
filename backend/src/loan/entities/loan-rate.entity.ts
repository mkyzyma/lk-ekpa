import { IsBoolean, IsDecimal } from "class-validator";
import { Column, Entity, PrimaryGeneratedColumn } from "typeorm";


@Entity('loan_rate')
export class LoanRate {
  @PrimaryGeneratedColumn()
  id: number;

  @IsDecimal()
  @Column('real')
  rate: number;

  @IsDecimal()
  @Column('real',{nullable: true, default: null})
  graceRate: number;

}
