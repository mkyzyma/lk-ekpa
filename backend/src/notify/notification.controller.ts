import {
  Body,
  Controller,
  Get,
  HttpCode,
  HttpException,
  HttpStatus,
  Post,
  Res,
  UploadedFile,
  UseGuards,
  UseInterceptors,
} from '@nestjs/common';
import { FileInterceptor } from '@nestjs/platform-express';
import { createReadStream } from 'fs';
import { diskStorage } from 'multer';
import { JwtAuthGuard } from '@src/admin/auth/jwt-auth.guard';
import { NOTIFICATION_FILE_PATH } from '@src/auth/constants';
import { editFileName } from '@src/file-upload.utils';
import { checkingDir } from '@src/utils';
import { CreateNotificationDto } from './DTOs/createNotification.dto';
import { FileService } from './file.service';
import { NotifyService } from './notify.service';

@Controller('notification')
export class NotificationController {
  constructor(
    private notificationService: NotifyService,
    private fileService: FileService,
  ) {}

  @UseGuards(JwtAuthGuard)
  @Get('admin/getAllNotification')
  getAllNotification() {
    return this.notificationService.getAllNotification();
  }

  @UseGuards(JwtAuthGuard)
  @Post('admin/createNotification')
  @UseInterceptors(
    FileInterceptor('file', {
      storage: diskStorage({
        destination: NOTIFICATION_FILE_PATH,
        filename: editFileName,
      }),
    }),
  )
  @HttpCode(HttpStatus.OK)
  createNotification(
    @Body() notification: CreateNotificationDto,
    @UploadedFile() file: Express.Multer.File,
  ) {}

  @UseGuards(JwtAuthGuard)
  @Post('admin/file')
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
}
