import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Between, LessThan, MoreThan, Repository } from 'typeorm';
import { daysBetween, formatDate } from '@src/utils';

import { Loan, Member } from '../entities';

@Injectable()
export class LoanService {
  constructor(
    @InjectRepository(Loan, 'export')
    private readonly repositoryLoan: Repository<Loan>,
  ) {}

  async getLoansWithRemainingDays(daysToPayment: number) {
    const today = new Date();

    today.setHours(17, 0, 0, 0);

    const paymentDate = new Date(
      today.setDate(today.getDate() + daysToPayment),
    );

    const listOfLoanMember = await this.repositoryLoan.find({
      relations: ['member'],
      where: { paymentDate: paymentDate },
    });
    const listOfMember = [];
    await listOfLoanMember.forEach(async (item) => {
      if (item.paymentMain) {
        const memberLoan = {
          memberId: (await item.member).id,
          loan_sum:
            +item.paymentMain +
            +item.paymentPercent +
            +item.paymentDebtMain +
            +item.paymentDebtPercent,
          createDate: formatDate(new Date(item.createdAt)).slice(0, -9),
          loan_name: item.description.split('.')[1],
        };
        listOfMember.push(memberLoan);
      }
    });
    return listOfMember;
  }
}
