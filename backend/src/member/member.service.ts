import {
  BadRequestException,
  HttpException,
  HttpStatus,
  Injectable,
} from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { VisitorsService } from '@src/statistics/visitors.servise';
import { Repository, IsNull, Not } from 'typeorm';

import { Member } from '../entities';
import { NotificationAcceptService } from '../persistent/notification-accept.service';
import { MemberMobAppTokenService } from './memberMobAppToken.service';
const axios = require('axios').default;
const qs = require('querystring');

// axios.interceptors.request.use(request => {
//   console.log('Request', JSON.stringify(request, null, 2))
//   return request
// })

delete axios.defaults.headers;
delete axios.defaults.xsrfCookieName;
delete axios.defaults.xsrfHeaderName;
delete axios.defaults.maxContentLength;
delete axios.defaults.maxBodyLength;


@Injectable()
export class MemberService {
  constructor(
    @InjectRepository(Member, 'export')
    private readonly repositoryMember: Repository<Member>,
    private readonly notificationAcceptService: NotificationAcceptService,
    private readonly visitorsService: VisitorsService,
    private readonly memberMobAppTokenService: MemberMobAppTokenService,
  ) {}

  public async getMemberById(id: number): Promise<Member> {
    const member = await this.repositoryMember.findOne(id, {
      relations: ['deposits', 'loans', 'notifications'],
      select: ['id', 'phone', 'firstName', 'displayName', 'joinDate'], //
    });
    if (!member) {
      throw new HttpException(
        'такого пользователя не существует',
        HttpStatus.NOT_FOUND,
      );
    }
    const acceptNotifications = await this.notificationAcceptService.getNotificationAccepts(
      member.id,
    );
    member.acceptNotifications = acceptNotifications.map((x) => x.id);
    return member;
  }

  public async getMemberByIdForSendSms(id: number): Promise<Member> {
    const member = await this.repositoryMember.findOne(id, {
      select: ['id', 'phone'], //
    });
    if (member) {
      return member;
    }
  }

  public async getMemberByPhone(phone: string): Promise<Member> {
    return this.repositoryMember.findOne({
      where: { phone },
      select: [
        'id',
        'phone',
        'phoneVerificationCode',
        'phoneVerificationExpirationDate',
      ],
    });
  }

  public async updateMemberPhoneVerification(member: Member): Promise<void> {
    try {
      await this.repositoryMember.save(member);
    } catch (error) {
      throw new BadRequestException(error);
    }
  }
  private async parse(response) {
    const status = response.status;
    if (status === 200) {
      const data = response.data;
      if (parseInt(data.errorCode)) {
        const error = new Error(data.errorMessage);
      }
      return data;
    } else {
      throw new Error(`HTTP error ${status}`);
    }
  }

  public async onlinePayment(loanPayment): Promise<void> {
    const data = {
      userName: process.env.SBER_LOGIN,
      password: process.env.SBER_PASSWORD,
      orderNumber: Date.now().toString(),
      amount: Math.round(loanPayment.amount * 100),
      returnUrl: 'https://lk.ekpa.ru/dashboard',
      description: loanPayment.description,
    };

    // console.log('💥', {data})  
    // console.log('💥', {sberUrl: process.env.SBER_URL})

    try {
      const queuer = await axios.post(
        process.env.SBER_URL,
        data,
        {          
          headers: {            
            'Content-type': 'application/json',
          },

          timeout: 15000
        },
      );
      const response = this.parse(queuer);
      
      const responce_data = await response

      // console.log('💥', responce_data)  

      return responce_data;
    } catch (error) {
      console.log('💥 Sber error');
      throw error;
    }
  }

  public async getStatisticsOfMembers(days) {
    const countOfMember = await this.repositoryMember.count({
      phone: Not(IsNull()),
    });
    const lastDaysStatistics = await this.visitorsService.getLastDaysStatistics(
      days,
    );
    const getVisitorsToday = await this.visitorsService.getVisitorsToday();
    const IOSMembers = await this.memberMobAppTokenService.getCountOfToken();
    return {
      countOfMember: countOfMember,
      visitorsToday: getVisitorsToday,
      forChart: lastDaysStatistics,
      IOSMembers: IOSMembers,
    };
  }
}
