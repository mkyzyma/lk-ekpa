import {
  IsNotEmpty,
  IsNumberString,
} from 'class-validator';

export class NotificationAcceptRequest {
  @IsNotEmpty()
  @IsNumberString()
  id: string;
}
