import {
  Injectable,
  CanActivate,
  ExecutionContext,
  HttpException,
} from '@nestjs/common';

import { AgreementAcceptService } from '../persistent/agreement-accept.service';

@Injectable()
export class MemberAgreementGuard implements CanActivate {
  constructor(private readonly agreementAcceptService: AgreementAcceptService) {
  }

  async canActivate(
    context: ExecutionContext,
  ): Promise<boolean> {
    const { user } = context.switchToHttp().getRequest();
    const agreementAccepted = await this.agreementAcceptService.getAgreementAccept(user.id);
    if (!agreementAccepted) {
      throw new HttpException('Пользователь не принял требуемые соглашения', 420);
    }
    return true;
  }
}
