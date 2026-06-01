import {
  IsNotEmpty,
  Length,
  Matches,
} from 'class-validator';

export class PhoneLoginRequest {
  @IsNotEmpty()
  @Matches(RegExp('^[0-9]+$'))
  @Length(10)
  phone: string;

  @IsNotEmpty()
  @Length(4)
  phoneVerificationCode: string;
}
