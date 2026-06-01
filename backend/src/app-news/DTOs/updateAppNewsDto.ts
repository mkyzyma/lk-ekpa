import { IsOptional } from "class-validator";

export class UpdateAppNewsDto {
  @IsOptional()
  newID: number;

  @IsOptional()
  oldID: number;
}