import {
  IsDate,
  IsString,
  IsNotEmpty,
  IsObject,
  IsOptional,
  MaxLength,
  ValidateNested,
  IsNumber,
} from 'class-validator';
import { Type } from 'class-transformer';
import {
  Column,
  Entity,
  Index,
  JoinColumn,
  ManyToOne,
  PrimaryGeneratedColumn,
} from 'typeorm';
import { Notify } from './notify.entity';

@Entity('file')
export class File {
  @PrimaryGeneratedColumn()
  id: number;

  @IsNotEmpty()
  @IsOptional()
  @IsString()
  @Column('text')
  filename: string;

  @IsNotEmpty()
  @IsOptional()
  @IsString()
  @Column('text', { nullable: true })
  file_description: string;

  @IsOptional()
  @IsNumber()
  @Column('numeric', { nullable: true })
  member: number;

  @ManyToOne(() => Notify, (id_notification: Notify) => id_notification.files)
  @JoinColumn({ name: 'notification_id' })
  public notification: Notify;
}
