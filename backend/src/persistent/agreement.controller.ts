import {
  Controller,
  HttpCode,
  HttpStatus,
  Post,
  UseGuards,
} from '@nestjs/common';
import { AuthGuard } from '@nestjs/passport';

import { AgreementAcceptService } from './agreement-accept.service';
import { MemberAuthenticated } from '../member/member-authenticatted.decorator';
import { Member } from '../entities';

@Controller('agreement')
export class AgreementController {
  constructor(private readonly agreementAcceptService: AgreementAcceptService) {
  }

  @Post()
  @HttpCode(HttpStatus.OK)
  @UseGuards(AuthGuard())
  async postAgreement(
    @MemberAuthenticated() member: Member,
  ): Promise<void> {
    this.agreementAcceptService.setAgreementAccept(member.id);
  }
}
