import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';

import {
  AgreementAccept,
} from '../entities';

@Injectable()
export class AgreementAcceptService {
  constructor(
    @InjectRepository(AgreementAccept, 'persistent')
    private readonly repository: Repository<AgreementAccept>,
  ) {
  }

  public async getAgreementAccept(memberID: number): Promise<boolean> {
    const agreementAccept = await this.repository.findOne({ where: { memberID } });
    return !!agreementAccept;
  }

  public async setAgreementAccept(memberID: number): Promise<void> {
    await this.repository.save([{ memberID }]);
  }
}
