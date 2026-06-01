import { BullModule } from '@nestjs/bull';
import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { PassportModule } from '@nestjs/passport';
import { JwtModule } from '@nestjs/jwt';

import {
  LoginAttempt,
  RefreshToken,
} from '../entities';
import {
  AuthService,
  TokenService,
  D7NetworkService,
  SendPulseService,
  LoginAttemptService,
} from '../services';
import { MemberModule } from '../member/member.module';
import configuration from '../configuration';

import {
  QUEUE_PROCESSOR_IDS,
} from './constants';
import { AuthController } from './auth.controller';
import { JwtStrategy } from './strategies/jwt.strategy';
import { AuthProcessor } from './auth.processor';
import { GreenSmsService } from './greenSms.service';

@Module({
  imports: [
    TypeOrmModule.forFeature([
      LoginAttempt,
      RefreshToken,
    ], 'persistent'),
    BullModule.registerQueue({
      name: QUEUE_PROCESSOR_IDS.Auth,
    }),
    PassportModule.register({ defaultStrategy: 'jwt' }),
    JwtModule.register({
      secret: configuration.jwt.secretOrKey,
      signOptions: {
        expiresIn: configuration.jwt.expiresIn,
      },
    }),
    MemberModule,
  ],
  providers: [
    LoginAttemptService,
    TokenService,
    JwtStrategy,
    AuthService,
    AuthProcessor,
    D7NetworkService,
    SendPulseService,
    GreenSmsService
  ],
  controllers: [AuthController],
})
export class AuthModule {
}
