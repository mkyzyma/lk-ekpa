import { InjectQueue } from '@nestjs/bull';
import { Injectable } from '@nestjs/common';
import { Queue } from 'bull';
import { NotifyService } from '@src/notify/notify.service';

@Injectable()
export class MessageProducerService {
  constructor(
    @InjectQueue('message-queue') private queue: Queue,
    private readonly notifyService: NotifyService,
  ) {}

  async sendMessage() {
    const members = await this.notifyService.sendSmsNotification();

    members.forEach(async (item) => {
      await this.queue.add('message-job', {
        text: item,
      });
    });
    if (!members.length) {
      return {
        message: 'Нечего отправлять',
      };
    }

    return {
      members,
      message: `отправленно ${members.length} смс-уведомлений`,
    };
  }
}
