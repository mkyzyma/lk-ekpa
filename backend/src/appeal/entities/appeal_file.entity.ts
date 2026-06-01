import { IsDate } from "class-validator";
import { Column, CreateDateColumn, Entity, ManyToOne, PrimaryGeneratedColumn } from "typeorm";
import { AppealMessage } from ".";

@Entity('appeal_file')
export class AppealFile {
  @PrimaryGeneratedColumn()
  id: number;

  @Column('text')
  filename: string

  @ManyToOne(() => AppealMessage, (appeal_message) => appeal_message.id)
  message: AppealMessage

  @IsDate()
  @CreateDateColumn()
  created_at: Date;
}