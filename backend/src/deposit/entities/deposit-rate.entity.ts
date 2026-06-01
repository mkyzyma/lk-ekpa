import { IsBoolean, IsDecimal } from "class-validator";
import { Column, Entity, PrimaryGeneratedColumn } from "typeorm";


@Entity('deposit_rate')
export class DepositRate {
  @PrimaryGeneratedColumn()
  id: number;

  @Column('text')
  name: string

  @IsDecimal()
  @Column('real')
  rate: number;

  @IsDecimal()
  @Column('numeric')
  month: number;
}
