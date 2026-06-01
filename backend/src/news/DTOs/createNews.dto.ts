import { Type } from "class-transformer";
import { IsDate, IsDecimal, IsInt, IsNotEmpty, IsNumber, IsOptional, IsString } from "class-validator";

export class CreateNewsDto {
  @IsOptional()
  status?: string;

  @IsString()
  author: string

  @IsString()
  message: string
}
