import { IsNotEmpty, IsOptional } from "class-validator";

export class CreateRateDto {
  @IsNotEmpty()
  rate: number;

  @IsOptional()
  graceRate?: number;

  @IsOptional()
  id?: number
}
