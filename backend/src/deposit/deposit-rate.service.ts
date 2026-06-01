import { HttpException, HttpStatus, Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { CreateDepositRateDto } from './DTOs/createDepositRate.dto';
import { DepositRate } from './entities';


@Injectable()
export class DepositRateService {
  constructor(
    @InjectRepository(DepositRate, 'export')
    private readonly repositoryDepositRate: Repository<DepositRate>,
  ) {}

  async getAllRates() {
    return await this.repositoryDepositRate.find()
  }

  async createRate(createRate: CreateDepositRateDto) {
    const newRate = await this.repositoryDepositRate.create({rate: createRate.rate, name: createRate.name, month: createRate.month})
    await this.repositoryDepositRate.save(newRate)
    return {
      rate: newRate, 
      message: 'Процентная ставка успешно создана!'
    }
  }

  async updateRateById(updateRate: CreateDepositRateDto) {
    const oldRate = await this.repositoryDepositRate.findOne(updateRate.id)
    if (oldRate === updateRate) {
      throw new HttpException('нечего обновлять', HttpStatus.CONFLICT)  
    }
    oldRate.rate = updateRate.rate
    oldRate.name = updateRate.name
    oldRate.month = updateRate.month
    await this.repositoryDepositRate.save(oldRate)
    return {
      message: 'Процентная ставка успешно обновлена!'
    }
  }

  async deleteRateById(id: number) {
    const res = await this.repositoryDepositRate.delete(id)
    if (res.affected) {
      return {
        message: 'Процентная ставка успешно удалена!'
      }
    }
  }

}
