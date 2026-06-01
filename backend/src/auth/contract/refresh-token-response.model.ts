import {
  IsNotEmpty,
} from 'class-validator';

export class RefreshTokenResponse {
  @IsNotEmpty()
  accessToken: string;

}
