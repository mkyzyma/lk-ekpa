import { IsDate, IsDecimal, IsInt, IsNotEmpty, IsNumber } from 'class-validator';
import { Column, CreateDateColumn, Entity, PrimaryColumn, PrimaryGeneratedColumn} from 'typeorm';

@Entity('app_news')
export class AppNews {
  @PrimaryColumn()
  id: number;

  @IsNotEmpty()
  @Column({ nullable: false})
  img: string;

  @Column('text')
  title: string

  @Column({ default: true, nullable: false })
  new: boolean;

  @IsDate()
  @CreateDateColumn()
  created_at: Date;

}
