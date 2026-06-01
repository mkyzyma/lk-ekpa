import { IsDate } from "class-validator";
import { Column, CreateDateColumn, Entity, ManyToOne, PrimaryGeneratedColumn } from "typeorm";
import { Appeal } from ".";

@Entity('appeal_message')
export class AppealMessage {
  @PrimaryGeneratedColumn()
  id: number;

  @Column('text')
  message: string

  @Column('boolean')
  isAdmin: boolean

  @ManyToOne(() => Appeal, (appeal) => appeal.id)
  appeal: Appeal

  @IsDate()
  @CreateDateColumn()
  created_at: Date;
}