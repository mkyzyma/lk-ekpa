import {
  BadRequestException,
  Injectable,
  UnauthorizedException,
} from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import { InjectQueue } from '@nestjs/bull';
import { Queue } from 'bull';
import { DateTime } from 'luxon';

import { QUEUE_PROCESS_IDS, QUEUE_PROCESSOR_IDS } from './constants';

import { TokenService } from './token.service';
import { LoginAttemptService } from './login-attempt.service';
import { MemberService } from '../member/member.service';

import { Member } from '../entities';
import { AccessTokenPayload } from '../contract';

@Injectable()
export class AuthService {
  constructor(
    private readonly loginAttemptService: LoginAttemptService,
    private readonly memberService: MemberService,
    private readonly tokenService: TokenService,
    private readonly jwtService: JwtService,
    @InjectQueue(QUEUE_PROCESSOR_IDS.Auth)
    readonly queue: Queue,
  ) {}

  async validatePhoneSendVerificationCode(
    id: number,
    phone: string,
  ): Promise<void> {
    const member = await this.memberService.getMemberByPhone(phone);

    if (!member || member.id !== id) {
      throw new UnauthorizedException(
        'Номер пайщика и контактный телефон не совпадают или не найдены',
      );
    }
  }

  async phoneSendVerificationCode(
    phone: string,
    resend = false,
  ): Promise<void> {
    const member = await this.memberService.getMemberByPhone(phone);
    if (!member) {
      throw new UnauthorizedException(
        'Пайщик с таким номером телефона не найден',
      );
    }

    const valid = await this.loginAttemptService.validate(member.id);

    if (!valid) {
      throw new BadRequestException(
        'Превышено максимальное количество попыток входа. Попробуйте войти позднее.',
      );
    }

    if (
      member.phoneVerificationExpirationDate
      && member.phoneVerificationExpirationDate > DateTime.local().toJSDate()
    ) {
      if (resend) {
        throw new BadRequestException(
          'Отправка кода возможна не чаще одного раза за 5 минут',
        );
      } else {
        return;
      }
    }
    console.log('Генерируем код');
    
   
    if (member.id === 32818) {
      member.phoneVerificationCode ='00000' // для проверки apple
    } else {
    member.phoneVerificationCode = this.generateRandomDigits(5); // рандом меняем на 00000
    }
    member.phoneVerificationExpirationDate = DateTime.local()
      .plus({ minutes: 5 })
      .toJSDate();

    console.log(member.phoneVerificationCode);

    // send sms via redis
    const job = await this.queue.add(
      QUEUE_PROCESS_IDS.PhoneVerification,
      member,
      {
        removeOnComplete: true,
        attempts: 3,
      },
    );

    await job.getState();

    this.memberService.updateMemberPhoneVerification(member);
  }

  async phoneLogin(
    phone: string,
    phoneVerificationCode: string,
    ip: string,
  ): Promise<{
      refreshToken: string;
      expires: Date;
    }> {
    const member = await this.memberService.getMemberByPhone(phone);

    if (member === null || member === undefined) {
      throw new UnauthorizedException('Номер телефона не зарегистрирован');
    }

    const valid = await this.loginAttemptService.validate(member.id);
    if (!valid) {
      throw new BadRequestException(
        'Превышено максимальное количество попыток входа. Попробуйте войти позднее.',
      );
    }

    if (phoneVerificationCode !== member.phoneVerificationCode) {
      await this.loginAttemptService.register(member.id, ip);
      const attemps = await this.loginAttemptService.count(member.id);
      throw new UnauthorizedException(
        `Неверный код подтверждения входа в систему. Осталось попыток ${
          4 - attemps
        }`,
      );
    }

    await this.loginAttemptService.reset(member.id);
    return this.tokenService.createRefreshToken(member);
  }

  async validateMember(payload: AccessTokenPayload): Promise<Member> {
    const member = await this.memberService.getMemberById(
      parseInt(payload.sub, 10),
    );
    if (!member) {
      throw new UnauthorizedException();
    }
    return member;
  }

  async refreshToken(refreshToken: string): Promise<string> {
    const {
      accessToken,
    } = await this.tokenService.createAccessTokenFromRefreshToken(refreshToken);
    return accessToken;
  }

  // Генерация рандомного кода (параметр=длина)
  private generateRandomDigits(length: number): string {
    return Array.from({ length }, () => Math.floor(Math.random() * 10).toString()).join('');
  }
}
