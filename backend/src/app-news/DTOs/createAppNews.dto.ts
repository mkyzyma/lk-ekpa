import { IsDate, IsDecimal, IsInt, IsNotEmpty, IsNumber, IsOptional, IsString } from "class-validator";

export class CreateAppNewsDto {
  @IsOptional()
  id: number;

  @IsOptional()
  img: string;

  @IsOptional()
  title: string

  @IsOptional()
  new?: boolean;
}
