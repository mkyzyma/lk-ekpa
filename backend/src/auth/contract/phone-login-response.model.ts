export class PhoneLoginResponse {
  refreshToken: string;

  expires: Date;

  constructor(refreshToken: string, expires: Date) {
    this.refreshToken = refreshToken;
    this.expires = expires;
  }
}
