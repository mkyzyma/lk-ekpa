import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';

import { Member, Notification } from '../entities';

@Injectable()
export class NotificationService {
  constructor(
    @InjectRepository(Notification, 'export')
    private readonly repositoryNotification: Repository<Notification>,
  ) {}

  public async getNotifications(member: Member): Promise<Notification[]> {
    return this.repositoryNotification.find({ member });
  }
}
