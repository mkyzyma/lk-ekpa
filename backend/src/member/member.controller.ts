/* eslint-disable eqeqeq */
/* eslint-disable no-return-await */
/* eslint-disable @typescript-eslint/explicit-module-boundary-types */
/* eslint-disable linebreak-style */
/* eslint-disable max-len */
/* eslint-disable @typescript-eslint/no-unused-vars */
/* eslint-disable linebreak-style */
import {
  Body,
  Controller,
  Get,
  Header,
  HttpCode,
  HttpException,
  HttpStatus,
  Param,
  Post,
  Query,
  Res,
  UseGuards,
} from '@nestjs/common';
import { AuthGuard } from '@nestjs/passport';
import { NotifyService } from '@src/notify/notify.service';
import { isReadedRequest } from '@src/notify/notify-IsReaded-request.model';
import { Notify } from '@src/notify/entities';
import { getFileRequest } from '@src/notify/getfile-request.model';
import { FileService } from '@src/notify/file.service';
import { createReadStream, readdir } from 'fs';
import { checkingDir } from '@src/utils';
import { loanPayment } from '@src/loan/loan-payment.model';
import { VisitorsService } from '@src/statistics/visitors.servise';
import { LoanRequestService } from '@src/loan-request/loan-request.service';
import { CreateLoanRequestDto } from '@src/loan-request/DTOs/createLoanRequest.dto';
import { NewsService } from '@src/news/news.service';
import * as admin from 'firebase-admin';
import { PushNotificationService } from '@src/push-notification/push-notification.service';
import { MemberService } from './member.service';
import { NotificationAcceptService } from '../persistent/notification-accept.service';
import { Loan, Deposit, Member, NotificationAccept } from '../entities';
import { MemberAuthenticated } from './member-authenticatted.decorator';
import { MemberAgreementGuard } from './member-agreement.guard';
import { MemberMobAppTokenService } from './memberMobAppToken.service';
import express = require('express');
import * as path from 'path';
import { AvailableFilesIOSService } from '@src/availableFilesIOS/availableFilesIOS.service';
import { AppNewsService } from '@src/app-news/appNews.service';
import { JwtAuthGuard } from '@src/admin/auth/jwt-auth.guard';
import { EmailService } from '@src/email/email.service';
import { CreateEmailDto } from '@src/email/DTOs/createEmail.dto';

@Controller('member')
export class MemberController {
  constructor(
    private readonly notificationAcceptService: NotificationAcceptService,
    private readonly notifyService: NotifyService,
    private readonly fileService: FileService,
    private readonly memberService: MemberService,
    private readonly visitorService: VisitorsService,
    private readonly loanRequestService: LoanRequestService,
    private readonly newsService: NewsService,
    private readonly appNewsService: AppNewsService,
    // private readonly pushNotificationService: PushNotificationService,
    private readonly memberMobAppTokenService: MemberMobAppTokenService,
    private readonly availableFilesIOSService: AvailableFilesIOSService,
    private readonly emailService: EmailService,
  ) {}

  @Get()
  @HttpCode(HttpStatus.OK)
  @UseGuards(AuthGuard(), MemberAgreementGuard)
  async getAuthenticatedMember(
    @MemberAuthenticated() member: Member,
  ): Promise<Member> {
    const loans: Loan[] = await member.loans;
    const references: Array<Promise<unknown>> = [];
    loans.forEach((x: Loan) => {
      references.push(x.member);
      references.push(x.guarantors);
      references.push(x.shares);
      references.push(x.pledges);
    });
    const guaranties: Loan[] = await member.guaranties;
    guaranties.forEach((x: Loan) => {
      references.push(x.member);
    });
    const deposits = await member.deposits;
    deposits.forEach((x: Deposit) => {
      references.push(x.shares);
    });
    await Promise.all(references);
    await member.notifications;

    const acceptNotifications: Array<NotificationAccept> = await this.notificationAcceptService.getNotificationAccepts(
      member.id,
    );
    await this.visitorService.addVisitor();
    return {
      ...member,
      acceptNotifications: acceptNotifications.map((x) => x.id),
    };
  }

  // Я писал, тут отдельная таблица, Notify , не связанная, чтоб мы ее не обновляли скриптом SQl  для того чтобы пользователь мог отмечать прочитанные сообщения
  @Get('notify')
  @HttpCode(HttpStatus.OK)
  @UseGuards(AuthGuard(), MemberAgreementGuard)
  async getNotify(@MemberAuthenticated() member: Member) {
    const memberId = member.id;
    return await this.notifyService.getNotify(memberId);
  }

  @Post('file')
  @HttpCode(HttpStatus.OK)
  // @Header('Content-Type', 'application/pdf')
  // @Header('Content-Disposition', 'attachment; filename=notification')
  @UseGuards(AuthGuard(), MemberAgreementGuard)
  async getFile(
    @MemberAuthenticated() member: Member,
    @Body() request: getFileRequest,
    @Res() res,
  ) {
    const pdf = await this.fileService.getFileByName(
      member.id,
      request.filename,
    );
    const files = checkingDir('@src/static');
    if (files.indexOf(pdf.filename) != -1) {
      return createReadStream(`src/static/${pdf.filename}`).pipe(res);
    }
    // res.status(400).send({ error: 'file not found in server!' });
    throw new HttpException(
      {
        status: HttpStatus.FORBIDDEN,
        error: 'This is a custom message',
      },
      HttpStatus.FORBIDDEN,
    );
  }

  // @UseGuards(AuthGuard(), MemberAgreementGuard)
  @Get('get-file-ios/:filename')
  async fakeGetFile(@Param('filename') filename: string, @Res() res) {
    const isAvailable = await this.availableFilesIOSService.getFileInAvailableIOS(
      filename,
    );
    if (!isAvailable) {
      throw new HttpException('File not found', HttpStatus.NOT_FOUND);
    }
    await this.availableFilesIOSService.deleteFileInAvailableIOS(filename);
    return await res.sendFile(path.resolve('@src/static/') + '/' + filename);
  }

  @Post('file-ios')
  @HttpCode(HttpStatus.OK)
  @UseGuards(AuthGuard(), MemberAgreementGuard)
  async getFileIos(
    @MemberAuthenticated() member: Member,
    @Body() request: getFileRequest,
  ) {
    const pdf = await this.fileService.getFileByName(
      member.id,
      request.filename,
    );

    const files = checkingDir('@src/static');
    if (files.indexOf(pdf.filename) != -1) {
      await this.availableFilesIOSService.addFileInAvailableIOS(
        member.id,
        pdf.filename,
      );
      return 'get-file-ios/' + pdf.filename;
    }
  }

  @Post('send-mobile-app-token')
  @HttpCode(HttpStatus.OK)
  @UseGuards(AuthGuard())
  async sendMobileAppToken(@Body() req, @MemberAuthenticated() member: Member) {
    const tokenInfo = {
      memberId: member.id,
      token: req.token,
    };
    return await this.memberMobAppTokenService.prepareToCreateNewMemberMobAppToken(
      tokenInfo,
    );
  }

  @Post('create-mobile-app-token')
  @HttpCode(HttpStatus.OK)
  @UseGuards(AuthGuard())
  async createMobileAppToken(
    @Body() req,
    @MemberAuthenticated() member: Member,
  ) {
    const tokenInfo = {
      memberId: member.id,
      token: req.token,
    };
    return await this.memberMobAppTokenService.createNewMemberMobAppToken(
      tokenInfo,
    );
  }

  @Post('notify')
  @HttpCode(HttpStatus.OK)
  @UseGuards(AuthGuard())
  async toReadNotify(
    @MemberAuthenticated() member: Member,
    @Body() request: isReadedRequest,
  ) {
    const memberId = member.id;
    return await this.notifyService.isReaded(memberId, request.id);
  }

  @Post('readAllNotify')
  @HttpCode(HttpStatus.OK)
  @UseGuards(AuthGuard())
  async toReadAllNotify(@MemberAuthenticated() member: Member) {
    const memberId = member.id;
    return await this.notifyService.isAllReaded(memberId);
  }

  @Post('payment')
  @HttpCode(HttpStatus.OK)
  @UseGuards(AuthGuard())
  async payment(@Body() request: loanPayment) {
    return await this.memberService.onlinePayment(request);
  }

  @Post('loan-request')
  @HttpCode(HttpStatus.OK)
  @UseGuards(AuthGuard())
  async createLoanRequest(
    @MemberAuthenticated() member: Member,
    @Body() loanRequestDto: CreateLoanRequestDto,
  ) {
    loanRequestDto.member_id = member.id;
    loanRequestDto.display_name = member.displayName;
    return await this.loanRequestService.createLoanRequest(loanRequestDto);
  }

  @Get('news')
  @HttpCode(HttpStatus.OK)
  @UseGuards(AuthGuard())
  async getNews(@Query() { posts, page }) {
    if (page == 1) {
      page = 0;
    } else if (page > 1) {
      page = (page - 1) * posts;
    }
    // return await this.newsService.getAllNews();
    return await this.newsService.findAll(posts, page);
  }

  @Get('app-news')
  @HttpCode(HttpStatus.OK)
  @UseGuards(AuthGuard())
  async getAppNews() {
    return await this.appNewsService.getAllNews();
  }

  @Post('email')
  @HttpCode(HttpStatus.OK)
  @UseGuards(AuthGuard())
  async createEmail(
    @MemberAuthenticated() member: Member,
    @Body() body: CreateEmailDto,
  ) {
    return await this.emailService.createEmail(member.id, body.email);
  }

  @Get('email')
  @HttpCode(HttpStatus.OK)
  @UseGuards(AuthGuard())
  async getEmailById(@MemberAuthenticated() member: Member) {
    return await this.emailService.getEmailByMemberId(member.id);
  }
}
