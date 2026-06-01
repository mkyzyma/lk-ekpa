import { IsNotEmpty, Length, Matches } from 'class-validator';

export class loanPayment {
  @IsNotEmpty()
  description: string;

  @IsNotEmpty()
  amount: number;

}
