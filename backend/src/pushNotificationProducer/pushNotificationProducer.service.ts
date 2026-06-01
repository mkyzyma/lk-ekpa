import { InjectQueue } from '@nestjs/bull';
import { Injectable } from '@nestjs/common';
import { Queue } from 'bull';
import { LoanService } from '@src/loan/loan.service';
import { NotifyService } from '@src/notify/notify.service';

@Injectable()
export class PushNotificationProducerService {
  constructor(
    @InjectQueue('push-queue') private queue: Queue,
    private readonly notifyService: NotifyService,
    private readonly loanService: LoanService,
  ) {}

  async sendMessage() {
    const members = await this.notifyService.sendPushNotification();
    // return members
    members.forEach(async (data) => {
      await this.queue.add('push-job', {
        data,
      });
    });
    if (!members.length) {
      return {
        message: 'Нечего отправлять',
      };
    }
    const membersId = members.map((i) => i.memberId);

    return {
      membersId,
      message: `отправленно ${members.length} push-уведомлений`,
    };
  }

  async sendMessageAboutDelayPayment(remainingDays: number) {
    const members = await this.notifyService.getLoansWithRemainingDays(
      remainingDays,
    ); // берем сегодняшнюю дату прибавляем три дня и ищем займы где платеж соответсвует этой дате. уведомляем что платёж через 3 дня
    if (remainingDays !== 0) {
      members.forEach(async (data) => {
        await this.queue.add('payment-delay-push-job', {
          data,
        });
      });
      if (!members.length) {
        return {
          message: 'Нечего отправлять',
        };
      }
      const membersId = members.map((i) => i.memberId);

      return {
        membersId,
        message: `отправленно ${members.length} push-уведомлений`,
      };
    } else {
      members.forEach(async (data) => {
        await this.queue.add('payment-lastday-push-job', {
          data,
        });
      });
      if (!members.length) {
        return {
          message: 'Нечего отправлять',
        };
      }
      const membersId = members.map((i) => i.memberId);

      return {
        membersId,
        message: `отправленно ${members.length} push-уведомлений`,
      };
    }
  }

  async sendPushAllClients(push) {
    const members = await this.notifyService.getClientsWithToken(push);
    members.forEach(async (data) => {
      await this.queue.add('all-clients-push-job', {
        data,
      });
    });
    if (!members.length) {
      return {
        message: 'Нечего отправлять',
      };
    }
    const membersId = members.map((i) => i.memberId);

    return {
      membersId,
      message: `отправленно ${members.length} push-уведомлений`,
    };
  }

  async sendMessageAboutDepositCapitalization() {
    const members = await this.notifyService.getDepositsCapitalization();
    members.forEach(async (data) => {
      await this.queue.add('capitalization-deposit-push-job', {
        data,
      });
    });
    if (!members.length) {
      return {
        message: 'Нечего отправлять',
      };
    }
    const membersId = members.map((i) => i.memberId);

    return {
      membersId,
      message: `отправленно ${members.length} push-уведомлений`,
    };
  }
}
