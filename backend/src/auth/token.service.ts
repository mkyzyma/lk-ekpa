import { Injectable, UnauthorizedException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { JwtService } from '@nestjs/jwt';
import { Repository } from 'typeorm';
import { DateTime } from 'luxon';
import { SignOptions, TokenExpiredError } from 'jsonwebtoken';

import { RefreshTokenPayload } from './contract';

import { Member, RefreshToken } from '../entities';

import configuration from '../configuration';
import { MemberService } from '../member/member.service';

const BASE_OPTIONS: SignOptions = {
  issuer: 'https://lk.ekpa.ru',
  audience: 'https://owa.lk.ekpa.ru',
};

@Injectable()
export class TokenService {
  constructor(
    @InjectRepository(RefreshToken, 'persistent')
    private readonly repositoryRefreshToken: Repository<RefreshToken>,
    private readonly memberService: MemberService,
    private readonly jwt: JwtService,
  ) {}

  public async createRefreshToken(
    member: Member,
  ): Promise<{
    refreshToken: string;
    expires: Date;
  }> {
    const {
      jwt: { expiresIn },
    } = configuration;
    const expires = DateTime.local().plus({ seconds: expiresIn }).toJSDate();
    const entity = await this.repositoryRefreshToken.create({
      memberID: member.id,
      isRevoked: false,
      expires,
    });
    const refreshTokenEntity = await this.repositoryRefreshToken.save(entity);

    console.error('CREATED REFRESH TOKEN: ', refreshTokenEntity);
    const options: SignOptions = {
      ...BASE_OPTIONS,
      subject: String(member.id),
      jwtid: String(refreshTokenEntity.id),
      expiresIn: String(`${expiresIn}s`),
    };

    return {
      refreshToken: await this.jwt.signAsync({}, options),
      expires,
    };
  }

  public async createAccessTokenFromRefreshToken(
    token: string,
  ): Promise<{ memberID: number; accessToken: string }> {
    const { refreshToken } = await this.resolveRefreshToken(token);
    const accessToken = await this.createAccessToken(refreshToken.memberID);
    return { memberID: refreshToken.memberID, accessToken };
  }

  public async resolveRefreshToken(
    encoded: string,
  ): Promise<{
    refreshToken: RefreshToken;
  }> {
    const payload = await this.decodeRefreshToken(encoded);
    const refreshToken = await this.getStoredTokenFromRefreshTokenPayload(
      payload,
    );
    if (!refreshToken) {
      throw new UnauthorizedException('Токен не найден');
    }

    if (refreshToken.isRevoked) {
      throw new UnauthorizedException('Токен аннулирован');
    }

    console.error({ refreshToken });
    if (!refreshToken.memberID) {
      throw new UnauthorizedException('Нарушен формат токена');
    }

    try {
      const {
        jwt: { expiresIn },
      } = configuration;
      refreshToken.expires = DateTime.local()
        .plus({ seconds: expiresIn })
        .toJSDate();
      await this.repositoryRefreshToken.save(refreshToken);
    } catch (error) {
      console.warn('Не удалось обновить время истечения refresh токена');
    }

    return { refreshToken };
  }

  public async cleanup(): Promise<void> {
    await this.repositoryRefreshToken
      .createQueryBuilder('token')
      .delete()
      .where('token.expires <= :currentDate OR is_revoked = true', {
        currentDate: DateTime.local().toJSDate(),
      })
      .execute();
  }

  private async decodeRefreshToken(
    refreshToken: string,
  ): Promise<RefreshTokenPayload> {
    try {
      const payload = await this.jwt.verifyAsync(refreshToken);
      console.error({ payload });
      return payload;
    } catch (error) {
      if (error instanceof TokenExpiredError) {
        throw new UnauthorizedException('Срок действия токена истёк');
      } else {
        throw new UnauthorizedException('Нарушен формат токена');
      }
    }
  }

  private async createAccessToken(memberID: number): Promise<string> {
    const options: SignOptions = {
      ...BASE_OPTIONS,
      subject: String(memberID),
    };

    return this.jwt.signAsync({}, options);
  }

  private async getMemberFromRefreshTokenPayload(
    payload: RefreshTokenPayload,
  ): Promise<Member> {
    const { sub } = payload;
    if (!sub) {
      throw new UnauthorizedException('Нарушен формат токена');
    }

    return this.memberService.getMemberById(parseInt(sub, 10));
  }

  private async getStoredTokenFromRefreshTokenPayload(
    payload: RefreshTokenPayload,
  ): Promise<RefreshToken | null> {
    const id = payload.jti;
    if (!id) {
      throw new UnauthorizedException('Нарушен формат токена');
    }
    return this.repositoryRefreshToken.findOneOrFail(parseInt(id, 10));
  }
}
