import {
  IsNotEmpty,
  IsMobilePhone,
  IsNumberString,
} from 'class-validator';

export class PhoneVerificationCodeRequest {
  @IsNotEmpty()
  @IsNumberString()
  id: string;

  @IsNotEmpty()
  @IsMobilePhone('ru-RU')
  phone: string;
}
