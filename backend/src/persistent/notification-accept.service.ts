import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';

import {
  NotificationAccept,
} from '../entities';

@Injectable()
export class NotificationAcceptService {
  constructor(
    @InjectRepository(NotificationAccept, 'persistent')
    private readonly repository: Repository<NotificationAccept>,
  ) {
  }

  public async setNotificationAccept(notificationID: number): Promise<void> {
    await this.repository.save({ id: notificationID });
  }

  public async getNotificationAccepts(memberID: number): Promise<Array<NotificationAccept>> {
    return this.repository.find({ where: { memberID } });
  }
}
