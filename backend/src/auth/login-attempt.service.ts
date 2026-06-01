import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { IsNull, Repository, getConnection, MoreThan } from 'typeorm';
import { DateTime } from 'luxon';

import { LoginAttempt } from '../entities';

@Injectable()
export class LoginAttemptService {
  constructor(
    @InjectRepository(LoginAttempt, 'persistent')
    private readonly repositoryLoginAttempt: Repository<LoginAttempt>,
  ) {}

  public async validate(memberID: number): Promise<boolean> {
    const attempts = await this.count(memberID);

    if (attempts > 3) {
      return false;
    }

    return true;
  }

  public async count(memberID: number): Promise<number> {
    return this.repositoryLoginAttempt.count({
      where: {
        memberID,
        createdAt: MoreThan(DateTime.local().minus({ hours: 3 }).toJSDate()),
        expiredAt: IsNull(),
      },
    });
  }

  public async register(memberID: number, ip: string): Promise<void> {
    await this.repositoryLoginAttempt.insert({
      memberID,
      ip,
      createdAt: DateTime.local().toJSDate(),
    });
  }

  public async reset(memberID: number): Promise<void> {
    await getConnection('persistent')
      .createQueryBuilder()
      .update(LoginAttempt)
      .set({ expiredAt: DateTime.local().toJSDate() })
      .where('memberID = :memberID', { memberID })
      .execute();
  }
}
