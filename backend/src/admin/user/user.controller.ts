import {
  Body,
  Controller,
  Request,
  Get,
  Post,
  UseGuards,
  Param,
  HttpCode,
  HttpStatus,
  Res,
  HttpException,
  UseInterceptors,
  UploadedFile,
  UploadedFiles,
} from '@nestjs/common';
import { FileInterceptor, FilesInterceptor } from '@nestjs/platform-express';
import { createReadStream } from 'fs';
import { diskStorage } from 'multer';
import { AppNewsService } from '@src/app-news/appNews.service';
import { CreateAppNewsDto } from '@src/app-news/DTOs/createAppNews.dto';
import { UpdateAppNewsDto } from '@src/app-news/DTOs/updateAppNewsDto';
import { editFileName, imageFileFilter } from '@src/file-upload.utils';
import { LoanRequestService } from '@src/loan-request/loan-request.service';
import { CreateRateDto } from '@src/loan/DTO/createRate.dto';
import { LoanRateService } from '@src/loan/loan-rate.service';
import { MemberService } from '@src/member/member.service';
import { MessageProducerService } from '@src/messageProducer/messageProducer.service';
import { CreateNewsDto } from '@src/news/DTOs/createNews.dto';
import { NewsService } from '@src/news/news.service';
import { FileService } from '@src/notify/file.service';
import { NotifyService } from '@src/notify/notify.service';
import { PushNotificationService } from '@src/push-notification/push-notification.service';
import { PushNotificationProducerService } from '@src/pushNotificationProducer/pushNotificationProducer.service';
import { VisitorsService } from '@src/statistics/visitors.servise';
import { checkingDir } from '@src/utils';
import { AuthAdminService } from '../auth/authAdmin.service';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';
import { CreateUserDto } from './DTOs/createUser.dto';
import { User } from './entities/user.entity';
import { UserAuthenticated } from './user-authenticated.decorator';
import { UserService } from './user.service';

@Controller('admin')
export class UserController {
  constructor(
    private usersService: UserService,
    private memberService: MemberService,
    private visitorService: VisitorsService,
    private notificationService: NotifyService,
    private fileService: FileService,
    private loanRequestService: LoanRequestService,
    private loanRateService: LoanRateService,
    private newsService: NewsService,
    private appNewsService: AppNewsService,
    private authAdminService: AuthAdminService,
    private readonly pushNotificationProducerService: PushNotificationProducerService,
    private readonly messageProducerService: MessageProducerService,
  ) {}

  @UseGuards(JwtAuthGuard)
  @Get('profile')
  async getProfile(@UserAuthenticated() user: User) {
    const profile = await this.usersService.getByUserId(user.id);
    const loanRequestsCounter = await this.loanRequestService.getLoanRequestsCount();

    return {
      ...profile,
      loanRequestsCounter,
    };
  }

  @UseGuards(JwtAuthGuard)
  @Get('statistic-member/:days')
  getStatisticsOfMembers(@Param('days') days: number) {
    return this.memberService.getStatisticsOfMembers(days);
  }

  @UseGuards(JwtAuthGuard)
  @Get('getSendedLoanRequests')
  getSendedLoanRequests() {
    return this.loanRequestService.getSendedLoanRequests();
  }

  @UseGuards(JwtAuthGuard)
  @Get('getPositiveLoanRequests')
  getPositiveLoanRequests() {
    return this.loanRequestService.getPositiveLoanRequests();
  }

  @UseGuards(JwtAuthGuard)
  @Get('getNegativeLoanRequests')
  getNegativeLoanRequests() {
    return this.loanRequestService.getNegativeLoanRequests();
  }
  @HttpCode(200)
  @UseGuards(JwtAuthGuard)
  @Get('getMeetingLoanRequests')
  getMeetingLoanRequests() {
    return this.loanRequestService.getMeetingLoanRequests();
  }

  @UseGuards(JwtAuthGuard)
  @Post('setMeetingLoanRequests')
  setMeetingLoanRequests(@Body() body) {
    return this.loanRequestService.setMeetingLoanRequests(body.id);
  }

  @UseGuards(JwtAuthGuard)
  @Post('setPositiveLoanRequests')
  setPositiveLoanRequests(@Body() body) {
    return this.loanRequestService.setPositiveLoanRequests(body.id);
  }

  @UseGuards(JwtAuthGuard)
  @Post('setNegativeLoanRequests')
  setNegativeLoanRequests(@Body() body) {
    return this.loanRequestService.setNegativeLoanRequests(body.id);
  }

  @UseGuards(JwtAuthGuard)
  @Get('visitorsPeriod/:start/:finish')
  getStatisticsVisitorsPeriod(@Param('start') start, @Param('finish') finish) {
    return this.visitorService.getStatisticsVisitorsPeriod(start, finish);
  }

  // @UseGuards(JwtAuthGuard)
  // @Post('create-admin')
  // create(@Body() userDto: CreateUserDto) {
  //   return this.authAdminService.registration(userDto);
  // }

  @UseGuards(JwtAuthGuard)
  @Get('getAllNotification')
  getAllNotification() {
    return this.notificationService.getAllNotification();
  }

  @UseGuards(JwtAuthGuard)
  @Post('file')
  @HttpCode(HttpStatus.OK)
  async getFile(@Body() body, @Res() res) {
    const pdf = await this.fileService.getFileByNameForAdmin(body.filename);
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

  @UseGuards(JwtAuthGuard)
  @Post('create-news')
  createNews(@Body() news: CreateNewsDto) {
    return this.newsService.create(news);
  }

  @UseGuards(JwtAuthGuard)
  @Post('delete-news')
  deleteNews(@Body() body) {
    return this.newsService.deleteNewsById(body.id);
  }

  @UseGuards(JwtAuthGuard)
  @Get('news')
  getNews() {
    return this.newsService.getAllNews();
  }

  @UseGuards(JwtAuthGuard)
  @Post('send-push-new-notification-client')
  async sendPushNewNotificationClient() {
    return await this.pushNotificationProducerService.sendMessage();
  }

  @UseGuards(JwtAuthGuard)
  @Post('send-push-delay-payment-client')
  async sendPushDelayPaymentClient(@Body() body) {
    return await this.pushNotificationProducerService.sendMessageAboutDelayPayment(
      body.days,
    );
  }

  @UseGuards(JwtAuthGuard)
  @Post('send-push-capitalization-deposit-client')
  async sendPushCapitalizationDepositClient() {
    return await this.pushNotificationProducerService.sendMessageAboutDepositCapitalization();
  }

  @UseGuards(JwtAuthGuard)
  @Post('send-push-all-clients')
  async sendPushAllClients(@Body() body) {
    return await this.pushNotificationProducerService.sendPushAllClients(body);
  }

  @UseGuards(JwtAuthGuard)
  @Post('send-sms-notification')
  async sendSmsNotification() {
    return await this.messageProducerService.sendMessage();
  }

  @Get('app-news')
  @HttpCode(HttpStatus.OK)
  @UseGuards(JwtAuthGuard)
  async getAppNews() {
    return await this.appNewsService.getAllNews();
  }

  @UseGuards(JwtAuthGuard)
  @Post('create-app-news')
  createAppNews(@Body() news: CreateAppNewsDto) {
    return this.appNewsService.create(news);
  }

  @UseGuards(JwtAuthGuard)
  @Post('delete-app-news')
  deleteAppNews(@Body() body) {
    return this.appNewsService.deleteNewsById(body.id);
  }

  @UseGuards(JwtAuthGuard)
  @Post('update-app-news')
  updateAppNews(@Body() body) {
    return this.appNewsService.updateAppNewsById(body.oldID, body.newID);
  }
}
