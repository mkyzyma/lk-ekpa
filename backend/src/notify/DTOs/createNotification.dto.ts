import { IsNotEmpty, IsOptional } from "class-validator";

export class CreateNotificationDto {
  @IsNotEmpty()
  rate: number;
  
  @IsNotEmpty()
  name: string

  @IsNotEmpty()
  month: number;

  @IsOptional()
  id?: number
}