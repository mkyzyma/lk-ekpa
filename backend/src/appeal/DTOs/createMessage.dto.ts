import { IsNotEmpty } from "class-validator";

export class CreateMessageDto {

  @IsNotEmpty()
  appealId: number

  @IsNotEmpty()
  message: string
}