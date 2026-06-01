import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';

import {
  Member,
  DepositShare,
} from '../entities';

@Injectable()
export class DepositShareService {
  constructor(
    @InjectRepository(DepositShare, 'export')
    private readonly repositoryDepositShare: Repository<DepositShare>,
  ) {}

  async getMemberShareCollection(member: Member): Promise<DepositShare[]> {
    const collection = this.repositoryDepositShare.find({
      where: { member },
    });
    return collection;
  }
}
