import { BadRequestException, Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { LoanService } from '@src/loan/loan.service';
import { MemberService } from '@src/member/member.service';
import { MemberMobAppTokenService } from '@src/member/memberMobAppToken.service';
import { DepositService } from '@src/services';
import { prepareNotificationCounter } from '@src/utils';
import { Repository } from 'typeorm';
import { Notify } from './entities';

@Injectable()
export class NotifyService {
  constructor(
    @InjectRepository(Notify, 'export')
    private readonly repositoryNotify: Repository<Notify>,
    private readonly memberMobAppTokenService: MemberMobAppTokenService,
    private readonly memberService: MemberService,
    private readonly loanService: LoanService,
    private readonly depositService: DepositService,
  ) {}

  public async getLoansWithRemainingDays(daysToPayment: number) {
    const members = await this.loanService.getLoansWithRemainingDays(
      daysToPayment,
    );
    const memberForPushNotification = [];
    for (let i = 0; i < members.length; i++) {
      const memberMobAppToken = await this.memberMobAppTokenService.getMobAppToken(
        Number(members[i].memberId),
      );
      if (memberMobAppToken) {
        memberForPushNotification.push({
          token: memberMobAppToken.first_token,
          ...members[i],
        });
      }
    }
    return memberForPushNotification;
  }

  public async getDepositsCapitalization() {
    const members = await this.depositService.getDepositForCapitalizationToday();
    const memberForPushNotification = [];
    for (let i = 0; i < members.length; i++) {
      const memberMobAppToken = await this.memberMobAppTokenService.getMobAppToken(
        Number(members[i].memberId),
      );
      if (memberMobAppToken) {
        memberForPushNotification.push({
          token: memberMobAppToken.first_token,
          ...members[i],
        });
      }
    }
    return memberForPushNotification;
  }

  public async getClientsWithToken(push) {
    const members = await this.memberMobAppTokenService.getAllTokens();
    const memberForPushNotification = members.map((item) => {
      return {
        ...push,
        token: item.first_token,
        memberId: item.member_id,
      };
    });
    return memberForPushNotification;
  }

  public async sendPushNotification() {
    const listOfMember = await this.repositoryNotify.find({
      relations: ['files'],
      where: { is_sended_push: false, is_readed: false },
    });

    const uniqueMembers = listOfMember.reduce(function (acc, el) {
      acc[el.member] = (acc[el.member] || 0) + 1;
      return acc;
    }, {});

    let memberForPushNotification = [];
    let isSendedNotificationByPush = [];
    for (const memberId of Object.keys(uniqueMembers)) {
      const memberMobAppToken = await this.memberMobAppTokenService.getMobAppToken(
        Number(memberId),
      );
      if (memberMobAppToken) {
        memberForPushNotification.push({
          token: memberMobAppToken.first_token,
          quantityOfMessage: uniqueMembers[memberId],
          memberId: memberId,
        });
        isSendedNotificationByPush = listOfMember.filter(
          (notification) => Number(notification.member) === Number(memberId),
        );
      }
    }

    const successSendingPushNotification = isSendedNotificationByPush.map(
      (i) => {
        i.is_sended_push = !i.is_sended_push;
        return i;
      },
    );
    await this.repositoryNotify.save(successSendingPushNotification);

    return memberForPushNotification;
  }

  public async sendSmsNotification() {
    const listOfMemeber = await this.repositoryNotify.find({
      relations: ['files'],
      where: { is_sended_sms: false, is_readed: false },
    });

    let isReadedNotify = [];
    listOfMemeber.forEach((i) => {
      if (!i.is_sended_sms) {
        i.is_sended_sms = !i.is_sended_sms;
      }
      isReadedNotify.push(i);
    });

    await this.repositoryNotify.save(isReadedNotify);

    const notificationCounter = listOfMemeber.map((item) => item.member);

    const uniqueMembers = Array.from(new Set(notificationCounter));
    const membersForSms = [];

    for (let i = 0; i < uniqueMembers.length; i++) {
      try {
        const member = await this.memberService.getMemberByIdForSendSms(
          uniqueMembers[i],
        );
        if (member) {
          membersForSms.push({
            member: member.id,
            phone: member.phone,
            counterMessages: prepareNotificationCounter(
              notificationCounter.filter((x) => x == member.id).length,
            ),
          });
        }
      } catch (error) {
        throw new BadRequestException(error);
      }
    }
    return membersForSms;
  }

  public async getNotify(member: number) {
    return this.repositoryNotify.find({
      relations: ['files'],
      where: {
        member: member,
      },
    });
  }

  public async getAllNotification() {
    return await this.repositoryNotify.find({
      relations: ['files'],
    });
  }

  public async isReaded(member: number, id: number) {
    const notify = await this.repositoryNotify
      .createQueryBuilder()
      .select()
      .where('member = :memberId', { memberId: member })
      .andWhere('id = :id', { id: id })
      .getOne();
    notify.is_readed = !notify.is_readed;
    return await this.repositoryNotify.save(notify);
  }

  public async isAllReaded(member: number) {
    const notify = await this.repositoryNotify.find({ member });

    let isReadedNotify = [];
    notify.forEach((i) => {
      if (!i.is_readed) {
        i.is_readed = !i.is_readed;
        i.readed_date = new Date();
      }
      isReadedNotify.push(i);
    });

    await this.repositoryNotify.save(isReadedNotify);
    return this.repositoryNotify.find({
      relations: ['files'],
      where: {
        member: member,
      },
    });
  }
}
