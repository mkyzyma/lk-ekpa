import {
  Controller,
  Get,
  HttpCode,
  HttpStatus,
} from '@nestjs/common';

@Controller('status')
export class StatusController {
  @Get()
  @HttpCode(HttpStatus.OK)
  async status(): Promise<string> {
    return 'ok';
  }
}
