import { IsDate, IsNumber, IsOptional } from "class-validator";
import { Column, Entity, PrimaryGeneratedColumn } from "typeorm";

@Entity('visitors')
export class Visitors {
  @PrimaryGeneratedColumn()
  id: number;

  @IsDate()
  @IsOptional()
  @Column('date', { name: 'visited_date'})
  visitedDate: Date;

  @IsOptional()
  @IsNumber()
  @Column('numeric',  { name: 'visited_counter'})
  visitedCounter: number;
}
