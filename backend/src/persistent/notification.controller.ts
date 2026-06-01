import {
  Body,
  Controller,
  Get,
  HttpCode,
  HttpStatus,
  Param,
  Post,
  UseGuards,
} from '@nestjs/common';
import { AuthGuard } from '@nestjs/passport';

import { MemberAuthenticated } from '../member/member-authenticatted.decorator';
import { MemberAgreementGuard } from '../member/member-agreement.guard';
import { Member, NotificationAccept } from '../entities';

import { NotificationAcceptRequest } from './contract';
import { NotificationAcceptService } from './notification-accept.service';

@Controller('notification')
export class NotificationController {
  constructor(private readonly notificationAcceptService: NotificationAcceptService) {
  }

  @Get(':id')
  @HttpCode(HttpStatus.OK)
  @UseGuards(AuthGuard(), MemberAgreementGuard)
  async getNotificationAccepts(
    @Param() id: number,
      @MemberAuthenticated() member: Member,
  ): Promise<Array<NotificationAccept>> {
    return this.notificationAcceptService.getNotificationAccepts(member.id);
  }

  @Post()
  @HttpCode(HttpStatus.OK)
  @UseGuards(AuthGuard(), MemberAgreementGuard)
  async postNotificationAccept(
    @Body() request: NotificationAcceptRequest,
  ): Promise<void> {
    this.notificationAcceptService.setNotificationAccept(parseInt(request.id, 10));
  }
}
