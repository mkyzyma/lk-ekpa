import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';

import {
  LoanShare,
  Member,
} from '../entities';

@Injectable()
export class LoanShareService {
  constructor(
    @InjectRepository(LoanShare, 'export')
    private readonly repositoryLoanShare: Repository<LoanShare>,
  ) {}

  async getMemberShareCollection(member: Member): Promise<LoanShare[]> {
    const collection = this.repositoryLoanShare.find({
      where: { member },
    });
    return collection;
  }
}
