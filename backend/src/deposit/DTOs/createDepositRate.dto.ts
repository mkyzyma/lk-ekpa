import { IsNotEmpty, IsOptional } from "class-validator";

export class CreateDepositRateDto {
  @IsNotEmpty()
  rate: number;
  
  @IsNotEmpty()
  name: string

  @IsNotEmpty()
  month: number;

  @IsOptional()
  id?: number
}
