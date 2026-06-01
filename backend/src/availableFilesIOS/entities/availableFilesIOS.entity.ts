import { IsDate, IsNotEmpty, IsNumber, IsOptional, IsString } from "class-validator";
import { Column, Entity, PrimaryGeneratedColumn } from "typeorm";

@Entity('available_files_ios')
export class AvailableFilesIOS {
  @PrimaryGeneratedColumn()
  id: number;

  @IsOptional()
  @IsNumber()
  @Column('numeric')
  member: number;

  @IsNotEmpty()
  @IsOptional()
  @IsString()
  @Column('text')
  filename: string;
}
