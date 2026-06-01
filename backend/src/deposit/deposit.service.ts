import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';

import {
  Deposit,
} from '../entities';
// import { generateDepositPaymentScheduleDocument } from './deposit-document-generator.pss';

@Injectable()
export class DepositService {
  constructor(
    @InjectRepository(Deposit, 'export')
    private readonly modelDeposit: Repository<Deposit>,
  ) {
  }

  async getDepositById(id: number):Promise<Deposit> {
    return this.modelDeposit.findOneOrFail(id);
  }

  async getDepositForCapitalizationToday() {
    const today = new Date()
    today.setHours(17, 0, 0, 0)

    // const paymentDate = new Date(today.setDate(today.getDate() + 17))
    // console.log(today);
    
    const listOfDepositsMember = await this.modelDeposit.find({
      relations: ['member'],
      where: { calculationDate: today}, 
    });

    const listOfMember = []
    await listOfDepositsMember.forEach(async item => {
      // const memberId = await item.member
      if(item.calculationSum) {
      const memberDeposit = {
        memberId: await item.member.id,
        capitalization_sum: item.calculationSum,
        amount: item.amount,
        deposit_name: item.description
        }
        listOfMember.push(memberDeposit)
      }
    })
    
    return listOfMember
  }
}
