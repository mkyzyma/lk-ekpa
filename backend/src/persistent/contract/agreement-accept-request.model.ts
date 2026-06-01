import {
  IsNotEmpty,
  IsNumberString,
} from 'class-validator';

export class AgreementAcceptRequest {
  @IsNotEmpty()
  @IsNumberString()
  id: string;
}
