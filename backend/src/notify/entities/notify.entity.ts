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
  OneToMany,
  PrimaryGeneratedColumn,
} from 'typeorm';
import { File } from './file.entity';

@Entity('notify')
export class Notify {
  @PrimaryGeneratedColumn()
  id: number;

  @IsOptional()
  @IsNumber()
  @Column('numeric')
  member: number;

  @IsOptional()
  @IsString()
  @Column('text')
  sender: string;

  @IsOptional()
  @IsString()
  @Column('text')
  kind: string;

  @IsNotEmpty()
  @MaxLength(300)
  @Column('text')
  message: string;

  @IsOptional()
  @IsNotEmpty()
  @Column('text')
  contact?: string;

  @IsOptional()
  @IsNotEmpty()
  @Column('boolean')
  is_readed: boolean;

  @IsOptional()
  @IsNotEmpty()
  @Column('boolean', { nullable: true})
  is_sended_push: boolean;

  @IsOptional()
  @IsNotEmpty()
  @Column('boolean', { nullable: true})
  is_sended_sms: boolean;

  @IsOptional()
  @Column('timestamp with time zone', {nullable: true})
  readed_date: Date;

  @IsDate()
  @Column('timestamp with time zone', { name: 'create_at' })
  createdAt: Date;

  @OneToMany(() => File, (file: File) => file.notification)
  public files: File[];
}
