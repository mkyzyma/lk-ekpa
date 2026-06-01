import {
  Body,
  Controller,
  Get,
  HttpCode,
  HttpStatus,
  Post,
  UseGuards,
} from '@nestjs/common';
import { AuthGuard } from '@nestjs/passport';
import { JwtAuthGuard } from '@src/admin/auth/jwt-auth.guard';
import { MemberAgreementGuard } from '@src/member/member-agreement.guard';
import { CreateRateDto } from './DTO/createRate.dto';
import { LoanRateService } from './loan-rate.service';

@Controller('loan')
export class LoanController {
  constructor(private readonly loanRateService: LoanRateService) {}

  @UseGuards(JwtAuthGuard)
  @Get('/admin/getRates')
  getAllRatesAdmin() {
    return this.loanRateService.getRate();
  }

  @UseGuards(AuthGuard(), MemberAgreementGuard)
  @Get('getRates')
  getAllRates() {
    return this.loanRateService.getRate();
  }

  @UseGuards(JwtAuthGuard)
  @Post('/admin/createRate')
  async createRate(@Body() createRate: CreateRateDto) {
    return this.loanRateService.createRate(createRate);
  }
  @UseGuards(JwtAuthGuard)
  @Post('/admin/updateRate')
  async updateRate(@Body() updateRate: CreateRateDto) {
    return this.loanRateService.updateRateById(updateRate);
  }

  @UseGuards(JwtAuthGuard)
  @Post('/admin/deleteRateById')
  async deleteRateById(@Body() body) {
    return await this.loanRateService.deleteRateById(Number(body.id));
  }
}
