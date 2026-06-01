import { IsNotEmpty, Length, Matches } from 'class-validator';

export class getFileRequest {
  @IsNotEmpty()
  filename: string;
}
