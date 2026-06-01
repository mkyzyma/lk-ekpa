import { IsDate, IsDecimal, IsInt, IsNotEmpty, IsNumber } from 'class-validator';
import { Column,Index, CreateDateColumn, Entity, PrimaryColumn, PrimaryGeneratedColumn, UpdateDateColumn} from 'typeorm';

@Entity('member_mob_app_token')
export class MemberMobAppToken {
  @PrimaryColumn({unique:true})
  member_id: number;

  @Column('text', { name:'first_token', nullable:true})
  first_token: string;

  @Column('text', { name:'second_token', nullable:true})
  second_token: string;

  @IsDate()
  @CreateDateColumn()
  created_at: Date;

  @IsDate()
  @UpdateDateColumn()
  updated_at: Date;

}
