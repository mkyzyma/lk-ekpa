import { IsNumber } from "class-validator";
import { Column, Entity, PrimaryColumn, PrimaryGeneratedColumn } from "typeorm";

@Entity('email')
export class Email {
  @PrimaryColumn()
  member: number;

  @Column('text')
  email: string
}