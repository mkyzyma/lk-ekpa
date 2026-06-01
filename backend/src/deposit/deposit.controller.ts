import { Body, Controller, Get, Post, UseGuards } from '@nestjs/common';
import { AuthGuard } from '@nestjs/passport';
import { JwtAuthGuard } from '@src/admin/auth/jwt-auth.guard';
import { MemberAgreementGuard } from '@src/member/member-agreement.guard';
import { DepositRateService } from './deposit-rate.service';
import { CreateDepositRateDto } from './DTOs/createDepositRate.dto';

@Controller('deposit')
export class DepositController {
  constructor(private depositRateService: DepositRateService) {}

  @UseGuards(JwtAuthGuard)
  @Get('/admin/getRates')
  getAllRatesAdmin() {
    return this.depositRateService.getAllRates();
  }

  @UseGuards(AuthGuard(), MemberAgreementGuard)
  @Get('getRates')
  getAllRates() {
    return this.depositRateService.getAllRates();
  }

  @UseGuards(JwtAuthGuard)
  @Post('/admin/createRate')
  async createRate(@Body() createDepositRate: CreateDepositRateDto) {
    return this.depositRateService.createRate(createDepositRate);
  }

  @UseGuards(JwtAuthGuard)
  @Post('/admin/updateRate')
  async updateRate(@Body() updateRate: CreateDepositRateDto) {
    return this.depositRateService.updateRateById(updateRate);
  }

  @UseGuards(JwtAuthGuard)
  @Post('/admin/deleteRateById')
  async deleteRateById(@Body() body) {
    return await this.depositRateService.deleteRateById(Number(body.id));
  }
}
