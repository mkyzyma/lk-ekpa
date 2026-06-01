import { BadRequestException, Injectable, NotFoundException } from "@nestjs/common";
import { InjectRepository } from "@nestjs/typeorm";
import { Repository } from "typeorm";
import { MemberMobAppToken } from "./entities";

@Injectable()
export class MemberMobAppTokenService {
  constructor(
    @InjectRepository(MemberMobAppToken, 'export')
    private readonly repositoryMemberMobAppToken: Repository<MemberMobAppToken>,
  ) { }
  
  async prepareToCreateNewMemberMobAppToken(tokenInfo) {
    if (tokenInfo.token) {
      const device = await this.checkToken(tokenInfo)
      switch (device) {
        case 'currentDevice':
          // Всё нормально спрашивать ничего не будем
          return {
            status: 'NICE_DEVICE_TOKEN'
          }
        case 'newDeviceWithToken':
          // Токен есть, но устройство другое спросим хочет ли юзер получать уведомления сюда?
          return {
            status: 'GUEST_DEVICE_TOKEN'
          }
        case 'newDevice':
          // Токена нет, юзер впервые зашёл с мобильника, спросим, хочет ли юзер получать уведомления сюда?'
          return {
            status: 'NEW_DEVICE_TOKEN'
          }
      }
        
    } else {
      // зашли с браузера
      return {
        status: 'IT_IS_BROWSER'
      }
    }
    
  }

  async createNewMemberMobAppToken(tokenInfo) {
    if (tokenInfo.token === '') {
      throw new BadRequestException()
    }
    return await this.repositoryMemberMobAppToken.save({member_id: tokenInfo.memberId, first_token: tokenInfo.token})
  }

  async checkToken (tokenInfo) {
    const memberMobAppToken = await this.repositoryMemberMobAppToken.findOne(tokenInfo.memberId)
    if (memberMobAppToken && memberMobAppToken.first_token === tokenInfo.token) {
      return 'currentDevice'
    }
    if (memberMobAppToken && memberMobAppToken.first_token !== tokenInfo.token) {
      return 'newDeviceWithToken'
    }
    if(!memberMobAppToken || !memberMobAppToken.first_token) {
      return 'newDevice'
    }
  }

  async getMobAppToken(memberId) {
    const memberHasToken = await this.repositoryMemberMobAppToken.findOne({ where: { member_id: memberId } });
    return memberHasToken
  }

  async getAllTokens() {
    return await this.repositoryMemberMobAppToken.find();
  }
  async getCountOfToken() {
    const tokens = await this.repositoryMemberMobAppToken.find();
    return tokens.length
  }
}