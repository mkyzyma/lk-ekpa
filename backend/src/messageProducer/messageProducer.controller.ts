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
import { MessageProducerService } from './messageProducer.service';

@Controller('message-producer')
export class MessageProducerController {
  constructor(
    private readonly messageProducerService: MessageProducerService
  ) {}

  // @Post('send-message-sms')
  // async sendMessage(){
  //   const list = await this.messageProducerService.sendMessage()
  //   return list
  // }
}
