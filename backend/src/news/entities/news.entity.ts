import { IsDate, IsDecimal, IsInt, IsNotEmpty, IsNumber } from 'class-validator';
import { Column, CreateDateColumn, Entity, PrimaryGeneratedColumn} from 'typeorm';

@Entity('news')
export class News {
  @PrimaryGeneratedColumn()
  id: number;

  @IsNotEmpty()
  @Column({default: 'simple'})
  status: string;

  @Column('text')
  author: string

  @Column('text')
  message: string

  @IsDate()
  @CreateDateColumn()
  created_at: Date;

}
