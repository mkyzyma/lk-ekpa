import { Process, Processor } from '@nestjs/bull';
import { Job } from 'bull';
import { D7NetworkService, SendPulseService } from '@src/services';

@Processor('message-queue')
export class MessageProcessor {
  constructor(
    private readonly serviceD7Network: D7NetworkService,
    private readonly serviceSendPulse: SendPulseService,
  ) {}
  // @Process('message-job')
  // messagejob(job: Job<unknown>){
  //   console.log(job.data);

  // }

  @Process('message-job')
  async messagejob(job: Job) {
    if (job.data === null) {
      return;
    }

    const data = job.data;
    const today = new Date();
    const dd = String(today.getDate()).padStart(2, '0');
    const mm = String(today.getMonth() + 1).padStart(2, '0'); // January is 0!
    const yyyy = today.getFullYear();

    const idMessage = `${dd}.${mm}.${yyyy}`;
    // idMessage = '09.09.2021'
    try {
      // await this.serviceD7Network.sendSms(
      //   '79527001367',
      //   `У вас новое уведомление111!`,
      // );
      await this.serviceSendPulse.sendSmsNotififcation(
        data.text.phone,
        idMessage,
        data.text.counterMessages,
      );
    } catch (e) {
      console.error(e, 'Вторая попытка:');
    }
  }
}
