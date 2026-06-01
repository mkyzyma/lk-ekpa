import { HttpCode, HttpStatus, Ip } from '@nestjs/common';
import { Controller, Request, Post, UseGuards, Get, Body, Res, Req } from '@nestjs/common';
import { AuthGuard } from '@nestjs/passport';
import { CreateUserDto } from '../user/DTOs/createUser.dto';
import { AuthAdminService } from './authAdmin.service';
import { JwtAuthGuard } from './jwt-auth.guard';

@Controller('admin/auth')
export class AuthAdminController {
  constructor(private authAdminService: AuthAdminService){}

  @Post('/registration')
  async registration(@Body() userDto: CreateUserDto,
  @Res({ passthrough: true }) response
    ) {
      const userDate = await this.authAdminService.registration(userDto);
      response.cookie('refreshTokenAdmin', userDate.refreshToken, {
        // domain: null,
        maxAge: 30*24*60**60*1000,
        httpOnly: true,
        secure: true,
      });
      return userDate;
  }


  @Post('/login')
  @HttpCode(HttpStatus.OK)
  async login(
    @Body() userDto: CreateUserDto,
    @Res({ passthrough: true })
    response: {
      cookie: (
        key: string,
        value: string,
        options: {
          httpOnly: boolean;
          maxAge: number,
          secure: boolean;
          domain: string;
          sameSite: string;
        },
      ) => void;
    },
    @Ip() ip: string,
    ) {
    const userDate = await this.authAdminService.login(userDto);
    
      response.cookie('refreshTokenAdmin', userDate.refreshToken, {
        domain: null,
        maxAge: 30*24*60*60*1000,
        httpOnly: true,
        secure: true,
        sameSite: 'none',
      });
      return userDate;
  }


  @Post('/logout')
  async logout(
    @Req()
    request: {
    cookies: {
      refreshTokenAdmin: string;
    };
  },
  @Res({ passthrough: true }) response,
  // @Body() body
  ){

    const result = await this.authAdminService.logout(request.cookies.refreshTokenAdmin)
    response.cookie('refreshTokenAdmin', '')
    return result;
    // пока логаут не делаем, так как из за параметра в куках secure мы не можем парсить , соответсвенно токен мы удалить из базы не сможем, а поэтому нужно придумать другую логику удаления токенов из базы
  }

  @Get('/refresh-token')
  async refresh(
    @Req()
    request: {
    cookies: {
      refreshTokenAdmin: string;
    };
  },
    @Res({ passthrough: true }) response
  ){
    const userDate = await this.authAdminService.refresh(request.cookies.refreshTokenAdmin);
      response.cookie('refreshTokenAdmin', userDate.refreshToken, {
        domain: null,
        maxAge: 30*24*60*60*1000,
        httpOnly: true,
        secure: true,
        sameSite: 'none',
      });
      return userDate;
  }

}
