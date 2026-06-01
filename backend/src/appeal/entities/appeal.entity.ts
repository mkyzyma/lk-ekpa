import { IsDate, IsNumber, IsOptional } from 'class-validator';
import { Member } from '@src/entities';
import {
  Column,
  CreateDateColumn,
  Entity,
  Index,
  JoinColumn,
  ManyToOne,
  OneToMany,
  OneToOne,
  PrimaryGeneratedColumn,
} from 'typeorm';
import { AppealMessage } from '.';
import { Department } from './department.entity';
import { Status } from './status.entity';

@Entity('appeal')
export class Appeal {
  @PrimaryGeneratedColumn()
  id: number;

  @ManyToOne(() => Department, (department) => department.id)
  department: Department;

  @Column('text')
  theme: string;

  @ManyToOne(() => Status, (status) => status.id)
  status: Status;

  @Column('text')
  author: string;

  // @ManyToOne(() => Member, (member) => member.id)
  // member: Member

  @IsOptional()
  @IsNumber()
  @Column('numeric')
  member: number;

  @IsDate()
  @CreateDateColumn()
  created_at: Date;
}
