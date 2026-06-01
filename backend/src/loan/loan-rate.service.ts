import { HttpException, HttpStatus, Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { CreateRateDto } from './DTO/createRate.dto';
import { LoanRate } from './entities';


@Injectable()
export class LoanRateService {
  constructor(
    @InjectRepository(LoanRate, 'export')
    private readonly repositoryLoanRate: Repository<LoanRate>,
  ) {}

  async getRate () {
    return await this.repositoryLoanRate.find()
  }

  async createRate(createRate: CreateRateDto) {
    const newRate = await this.repositoryLoanRate.create({rate: createRate.rate, graceRate: createRate.graceRate})
    await this.repositoryLoanRate.save(newRate)
    return {
      rate: newRate, 
      message: 'Процентная ставка успешно создана!'
    }
  }

  async updateRateById(updateRate: CreateRateDto) {
    const oldRate = await this.repositoryLoanRate.findOne(updateRate.id)
    if (oldRate === updateRate) {
      throw new HttpException('nothing update', HttpStatus.CONFLICT)
    }
    oldRate.rate = updateRate.rate
    oldRate.graceRate = updateRate.graceRate
    await this.repositoryLoanRate.save(oldRate)
    return {
      message: 'Процентная ставка успешно обновлена!'
    }
  }

  async deleteRateById(id: number) {
    const res = await this.repositoryLoanRate.delete(id)
    if (res.affected) {
      return {
        message: 'Процентная ставка успешно удалена!'
      }
    }
  }

}
