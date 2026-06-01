import { Process, Processor } from '@nestjs/bull';
import { Job } from 'bull';
import { PushNotificationService } from '@src/push-notification/push-notification.service';
import { declOfNum } from '@src/utils';

@Processor('push-queue')
export class PushNotificationProcessor {
  constructor(
    private readonly pushNotificationService: PushNotificationService,
  ) {}

  @Process('push-job')
  async messagejob(job: Job) {
    if (job.data === null) {
      return;
    }
    const { data } = job.data;

    const message = {
      title: 'Сообщения',
      body: `Уважаемый пайщик, у вас ${
        data.quantityOfMessage
      } ${declOfNum(data.quantityOfMessage, [
        'новое сообщение',
        'новых сообщений',
        'новых сообщений',
      ])}!`,
      token: data.token,
    };
    try {
      await this.pushNotificationService.send(message);
    } catch (e) {
      console.error(e, 'Вторая попытка:');
    }
  }

  @Process('payment-delay-push-job')
  async paymentDelayMessagejob(job: Job) {
    if (job.data === null) {
      return;
    }
    const { data } = job.data;

    const message = {
      title: 'Оплата займа',
      body: `Уважаемый пайщик, через 3 дня необходимо внести платеж ${data.loan_sum} руб. по вашему займу «${data.loan_name}» от ${data.createDate}.`,
      token: data.token,
    };
    try {
      await this.pushNotificationService.send(message);
    } catch (e) {
      console.error(e, 'Вторая попытка:');
    }
  }

  @Process('payment-lastday-push-job')
  async paymentLastDayMessagejob(job: Job) {
    if (job.data === null) {
      return;
    }
    const { data } = job.data;

    const message = {
      title: 'Займы',
      body: `Уважаемый пайщик, сегодня последний день оплаты платежа ${data.loan_sum} руб. по вашему займу «${data.loan_name}» от ${data.createDate}.`,
      token: data.token,
    };
    try {
      await this.pushNotificationService.send(message);
    } catch (e) {
      console.error(e, 'Вторая попытка:');
    }
  }

  @Process('capitalization-deposit-push-job')
  async capitalizationDepositMessagejob(job: Job) {
    if (job.data === null) {
      return;
    }
    const { data } = job.data;

    const message = {
      title: 'Капитализация по вкладу',
      body: `Компенсация по вашему вкладу "${data.deposit_name}" составила ${data.capitalization_sum} руб. Баланс: ${data.amount} руб.`,
      token: data.token,
    };
    try {
      await this.pushNotificationService.send(message);
    } catch (e) {
      console.error(e, 'Вторая попытка:');
    }
  }

  @Process('all-clients-push-job')
  async allClientsMessagejob(job: Job) {
    if (job.data === null) {
      return;
    }
    const { data } = job.data;

    const message = {
      title: data.title,
      body: data.text,
      token: data.token,
    };
    try {
      await this.pushNotificationService.send(message);
    } catch (e) {
      console.error(e, 'Вторая попытка:');
    }
  }
}
