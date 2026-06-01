import { IsNotEmpty, Length, Matches } from 'class-validator';

export class isReadedRequest {
  @IsNotEmpty()
  id: number;
}
