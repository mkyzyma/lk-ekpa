import { ExtractJwt, Strategy } from 'passport-jwt';
import { PassportStrategy } from '@nestjs/passport';
import { Injectable, UnauthorizedException } from '@nestjs/common';

import configuration from '../../configuration';
import { AccessTokenPayload } from '../../contract';
import { Member } from '../../entities';
import { AuthService } from '../../services';

@Injectable()
export class JwtStrategy extends PassportStrategy(Strategy) {
  constructor(private readonly authService: AuthService) {
    super({
      jwtFromRequest: ExtractJwt.fromAuthHeaderAsBearerToken(),
      ignoreExpiration: false,
      secretOrKey: configuration.jwt.secretOrKey,
    });
  }

  async validate(payload: AccessTokenPayload): Promise<Member> {
    const member = await this.authService.validateMember(payload);
    if (!member) {
      throw new UnauthorizedException();
    }
    return member;
  }
}
