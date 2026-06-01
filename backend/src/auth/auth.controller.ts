import {
  Req,
  Body,
  Controller,
  Post,
  HttpCode,
  HttpStatus,
  UseFilters,
  Res,
  Ip,
  Get,
} from '@nestjs/common';
import { DateTime } from 'luxon';

import {
  PhoneVerificationCodeRequest,
  PhoneLoginRequest,
  PhoneLoginResponse,
  RefreshTokenResponse,
} from '../contract';
import { AuthService } from '../services';
import { InternalServerExceptionFilter } from '../internal-server-exception.filter';

@Controller('auth')
export class AuthController {
  constructor(private readonly authService: AuthService) { }

  @Post('phone-send-verification-code')
  @HttpCode(HttpStatus.OK)
  @UseFilters(new InternalServerExceptionFilter())
  async phoneSendVerificationCode(
    @Body() request: PhoneVerificationCodeRequest,
  ): Promise<void> {
    await this.authService.validatePhoneSendVerificationCode(
      parseInt(request.id, 10),
      request.phone,
    );
    return this.authService.phoneSendVerificationCode(request.phone);
  }

  @Post('phone-resend-verification-code')
  @HttpCode(HttpStatus.OK)
  @UseFilters(new InternalServerExceptionFilter())
  async phoneResendVerificationCode(
    @Body() request: PhoneVerificationCodeRequest,
  ): Promise<void> {
    await this.authService.validatePhoneSendVerificationCode(
      parseInt(request.id, 10),
      request.phone,
    );
    return this.authService.phoneSendVerificationCode(request.phone, true);
  }

  @Post('login')
  @HttpCode(HttpStatus.OK)
  @UseFilters(new InternalServerExceptionFilter())
  async login(
    @Body() request: PhoneLoginRequest,
      @Res({ passthrough: true })
      response: {
        cookie: (
          key: string,
          value: string,
          options: {
            httpOnly: boolean;
            expires: Date;
            secure: boolean;
            domain: string;
            sameSite: string;
          },
        ) => void;
      },
      @Ip() ip: string,
  ): Promise<PhoneLoginResponse> {
    const { refreshToken, expires } = await this.authService.phoneLogin(
      request.phone,
      request.phoneVerificationCode,
      ip,
    );
    response.cookie('Authentication', refreshToken, {
      domain: null ,
      expires,
      httpOnly: true,
      secure: true,
      sameSite: 'none',
    });
    return { refreshToken, expires };
  }

  @Post('ios/login')
  @HttpCode(HttpStatus.OK)
  @UseFilters(new InternalServerExceptionFilter())
  async loginIOS(
    @Body() request: PhoneLoginRequest,
      @Ip() ip: string,
  ) {
    const { refreshToken, expires } = await this.authService.phoneLogin(
      request.phone,
      request.phoneVerificationCode,
      ip,
    );
    return { refreshToken, expires };
  }

  @Post('refresh-token')
  @HttpCode(HttpStatus.OK)
  async refreshToken(
    @Req()
      request: {
        cookies: {
          Authentication: string;
        };
      },
  ): Promise<RefreshTokenResponse> {
    return {
      accessToken: await this.authService.refreshToken(
        request.cookies.Authentication,
      ),
    };
  }

  @Post('ios/refresh-token')
  @HttpCode(HttpStatus.OK)
  async refreshTokenIOS(
    @Body() request
  ) {
    return {
      accessToken: await this.authService.refreshToken(
        request.Authentication,
      ),
    };
  }

  @Post('logout')
  @HttpCode(HttpStatus.OK)
  @UseFilters(new InternalServerExceptionFilter())
  async logout(
    @Res({ passthrough: true })
      response: {
        cookie: (
          key: string,
          value: string,
          options: {
            httpOnly: boolean;
            expires: Date;
            secure: boolean;
            domain: string;
            sameSite: string;
          },
        ) => void;
      },
  ): Promise<void> {
    response.cookie('Authentication', '', {
      domain: null,
      expires: DateTime.local().toJSDate(),
      httpOnly: true,
      secure: true,
      sameSite: 'none'
    });
  }

}