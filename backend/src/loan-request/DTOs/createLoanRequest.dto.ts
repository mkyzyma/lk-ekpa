import { Type } from "class-transformer";
import { IsDate, IsDecimal, IsInt, IsNotEmpty, IsNumber, IsString } from "class-validator";

export class CreateLoanRequestDto {

  member_id: number

  display_name: string;

  // @IsNotEmpty()
  // request_status: string;

  @IsDecimal()
  @IsNotEmpty()
  summ: number;

  @IsDecimal()
  @IsNotEmpty()
  rate: number;

  @IsInt()
  @IsNotEmpty()
  period: number;

  @IsDecimal()
  graceRate: number;

  @IsDate()
  @Type(() => Date)
  dateStartLoan: Date;

  @IsString()
  guarantors: string

  @IsString()
  message: string
}
