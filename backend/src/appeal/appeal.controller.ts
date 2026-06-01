import {
  Body,
  Controller,
  Get,
  HttpCode,
  HttpException,
  HttpStatus,
  Param,
  Post,
  Res,
  UploadedFile,
  UploadedFiles,
  UseGuards,
  UseInterceptors,
} from '@nestjs/common';
import { AuthGuard } from '@nestjs/passport';
import { FileInterceptor, FilesInterceptor } from '@nestjs/platform-express';
import { diskStorage } from 'multer';
import path = require('path');
import { Member } from '@src/entities';
import { editFileName } from '@src/file-upload.utils';
import { MemberAgreementGuard } from '@src/member/member-agreement.guard';
import { MemberAuthenticated } from '@src/member/member-authenticatted.decorator';
import { AppealService } from './appeal.service';
import { CreateAppealDto } from './DTOs/createAppeal.dto';
import * as fs from 'fs-extra';
import { APPEAL_FILE_PATH } from '@src/auth/constants';
import { getFileRequest } from '@src/notify/getfile-request.model';
import { AppealMessageService } from './appealMessage.service';
import { checkingDir } from '@src/utils';
import { createReadStream } from 'fs';
import { CreateMessageDto } from './DTOs/createMessage.dto';

@Controller('appeal')
export class AppealController {
  constructor(
    private readonly appealService: AppealService,
    private readonly appealMessageService: AppealMessageService,
  ) {}

  @UseGuards(AuthGuard(), MemberAgreementGuard)
  @Get()
  @HttpCode(HttpStatus.OK)
  async getAppeals(@MemberAuthenticated() member: Member) {
    return await this.appealService.getAllAppeals(member.id);
  }

  @UseGuards(AuthGuard(), MemberAgreementGuard)
  @Get('/getAppealById/:id')
  @HttpCode(HttpStatus.OK)
  async getAppealsById(@Param('id') id, @MemberAuthenticated() member: Member) {
    const appeal = await this.appealService.getAppealbyMemberId(+id, member);
    if (!appeal) {
      throw new HttpException('Такого обращения нет', HttpStatus.NOT_FOUND);
    }
    const messages = await this.appealMessageService.getMessagesByAppeal(
      appeal,
    );
    return messages;
  }

  @UseGuards(AuthGuard(), MemberAgreementGuard)
  @Post()
  @UseInterceptors(
    FilesInterceptor('files', 5, {
      storage: diskStorage({
        destination: APPEAL_FILE_PATH,
        filename: editFileName,
      }),
    }),
  )
  @HttpCode(HttpStatus.OK)
  async createAppeal(
    @MemberAuthenticated() member: Member,
    @Body() appeal: CreateAppealDto,
    @UploadedFiles() files: Array<Express.Multer.File>,
  ) {
    const createdAppeal = await this.appealService.createAppeal(
      appeal,
      member,
      files,
    );
    files.forEach((item) => {
      fs.move(
        APPEAL_FILE_PATH + item.filename,
        APPEAL_FILE_PATH + createdAppeal.id + '/' + item.filename,
        function (err) {
          if (err) {
            return console.error(err);
          }
        },
      );
    });
    return createdAppeal;
  }

  @UseGuards(AuthGuard(), MemberAgreementGuard)
  @Post('/message')
  @UseInterceptors(
    FilesInterceptor('files', 5, {
      storage: diskStorage({
        destination: APPEAL_FILE_PATH,
        filename: editFileName,
      }),
    }),
  )
  @HttpCode(HttpStatus.OK)
  async createMessage(
    @MemberAuthenticated() member: Member,
    @Body() message: CreateMessageDto,
    @UploadedFiles() files: Array<Express.Multer.File>,
  ) {
    const appeal = await this.appealService.getAppealbyMemberId(
      +message.appealId,
      member,
    );
    if (!appeal) {
      throw new HttpException('Такого обращения нет', HttpStatus.NOT_FOUND);
    }
    const createdMessage = await this.appealMessageService.createAppealMessageForUser(
      appeal,
      message.message,
      files,
    );
    files.forEach((item) => {
      fs.move(
        APPEAL_FILE_PATH + item.filename,
        APPEAL_FILE_PATH + appeal.id + '/' + item.filename,
        function (err) {
          if (err) {
            return console.error(err);
          }
        },
      );
    });
    return createdMessage;
  }

  @UseGuards(AuthGuard(), MemberAgreementGuard)
  @Get('/file/:appeal/:filename')
  @HttpCode(HttpStatus.OK)
  async getFile(
    @MemberAuthenticated() member: Member,
    @Param('filename') filename,
    @Param('appeal') appeal,
    @Res() res,
  ) {
    const files = checkingDir(`uploads/appeals/${appeal}`);

    if (files.indexOf(filename) != -1) {
      return createReadStream(`uploads/appeals/${appeal}/${filename}`).pipe(
        res,
      );
    }

    throw new HttpException(
      {
        status: HttpStatus.NOT_FOUND,
        error: 'Файл не найден',
      },
      HttpStatus.NOT_FOUND,
    );
  }

  @UseGuards(AuthGuard(), MemberAgreementGuard)
  @Get('/status')
  @HttpCode(HttpStatus.OK)
  async getStatuses() {
    return await this.appealService.getAllStatuses();
  }

  @Post('/status')
  @HttpCode(HttpStatus.OK)
  async createStatus(@Body() body) {
    return await this.appealService.createStatus({
      id: body.id,
      status_name: body.status_name,
    });
  }

  @UseGuards(AuthGuard(), MemberAgreementGuard)
  @Get('/department')
  @HttpCode(HttpStatus.OK)
  async getDepartments() {
    return await this.appealService.getAllDepartments();
  }

  @Post('/department')
  @HttpCode(HttpStatus.OK)
  async createDepartment(@Body() body) {
    return await this.appealService.createDepartment({
      id: body.id,
      department_name: body.department_name,
    });
  }
}
