import { forwardRef, Module } from '@nestjs/common';
import { JwtModule } from '@nestjs/jwt';
import { PassportModule } from '@nestjs/passport';
import { TypeOrmModule } from '@nestjs/typeorm';
import { UserModule } from '../user/user.module';
import { AuthAdminController } from './authAdmin.controller';
import { AuthAdminService } from './authAdmin.service';
import { jwtConstants } from './constants';
import { Token } from './entities/tokens.entity';
import { JwtStrategy } from './jwt.strategy';
import { TokensService } from './token.service';

@Module({
  imports: [
    JwtModule.register({
      secret: jwtConstants.access.secret,
      signOptions: {
        expiresIn: jwtConstants.access.expiresIn,
      },
    }),
    // UserModule,
    TypeOrmModule.forFeature([Token], 'export'),
    forwardRef(() => UserModule),
    PassportModule],
    providers: [AuthAdminService,TokensService, JwtStrategy],
    exports: [AuthAdminService],
  controllers: [AuthAdminController],
})
export class AuthAdminModule {}
