import {
  Processor,
  Process,
  OnQueueActive,
  OnQueueCompleted,
} from '@nestjs/bull';
import { Job } from 'bull';

import { Member } from '../entities';
import { D7NetworkService, SendPulseService } from '../services';
import { QUEUE_PROCESSOR_IDS, QUEUE_PROCESS_IDS } from './constants';
import { GreenSmsService } from './greenSms.service';
import {} from './sendpulse.service';

@Processor(QUEUE_PROCESSOR_IDS.Auth)
export class AuthProcessor {
  constructor(
    private readonly serviceD7Network: D7NetworkService,
    private readonly serviceSendPulse: SendPulseService,
    private readonly serviceGreenSms: GreenSmsService,
  ) {}

  @Process(QUEUE_PROCESS_IDS.PhoneVerification)
  async loginVerificationCodeSend(job: Job<Member>) {
    if (job.data === null) {
      return;
    }

    const member = job.data;

    try {
      await this.serviceD7Network.sendSms(
        member.phone,
        `${member.phoneVerificationCode} - код для входа в личный кабинет КСП «ЭКПА»`,
      );
      await this.serviceGreenSms.sendSms(
        member.phone,
        `${member.phoneVerificationCode} - код для входа в личный кабинет КСП «ЭКПА»`,
      )
      // await this.serviceSendPulse.sendSms(
      //   member.phone,
      //   member.phoneVerificationCode,
      // );
    } catch (e) {
      console.error(e, 'Вторая попытка:');
    }
  }

  @OnQueueActive()
  onActive(job: Job) {
    console.log(
      `Processing job ${job.id} of type ${job.name} with data ${job.data}...`,
    );
  }

  @OnQueueCompleted()
  async onCompleted(job: Job) {
    console.log(
      `Completed job ${job.id} of type ${job.name} with result ${job.returnvalue}`,
    );
    await job.remove();
  }
}
