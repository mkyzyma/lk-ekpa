import { IsNotEmpty } from "class-validator";

export class CreateAppealDto {

  @IsNotEmpty()
  department: number

  @IsNotEmpty()
  theme: string

  @IsNotEmpty()
  message: string

  @IsNotEmpty()
  author: string

  // filenames: string[]
}
