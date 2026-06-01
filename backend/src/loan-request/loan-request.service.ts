import { BadRequestException, HttpException, HttpStatus, Injectable } from "@nestjs/common";
import { InjectRepository } from "@nestjs/typeorm";
import { Repository } from "typeorm";
import { CreateLoanRequestDto } from "./DTOs/createLoanRequest.dto";
import { LoanRequests } from "./entities/loan-request.entity";


@Injectable()
export class LoanRequestService {
  constructor(@InjectRepository(LoanRequests, 'export')
  private loanRequestsRepository:Repository<LoanRequests>){}

  async createLoanRequest(dto: CreateLoanRequestDto):Promise<LoanRequests>{
    const loanRequest = await this.loanRequestsRepository.create(dto);
    return await this.loanRequestsRepository.save(loanRequest)
  }

  async getLoanRequestsCount () {
    return await this.loanRequestsRepository.count({where: {request_status: 'sended'}})
  }

  async getSendedLoanRequests () {
    return await this.loanRequestsRepository.find({where: {request_status: 'sended'}})
  }

  async getPositiveLoanRequests () {
    return await this.loanRequestsRepository.find({where: {request_status: 'positive'}})
  }

  async getNegativeLoanRequests () {
    return await this.loanRequestsRepository.find({where: {request_status: 'negative'}})
  }

  async getMeetingLoanRequests () {
    return await this.loanRequestsRepository.find({where: {request_status: 'meeting'}})
  }

  async setMeetingLoanRequests (id: number) {
    const loanRequest = await this.loanRequestsRepository.findOne({where: {id: id}})
    if (!loanRequest) {
      throw new HttpException(
        'Заявки по такому id не найдено',
        HttpStatus.NOT_FOUND,
      );
    }
    loanRequest.request_status = 'meeting'
    return await this.loanRequestsRepository.save(loanRequest)
  }

  async setPositiveLoanRequests (id: number) {
    const loanRequest = await this.loanRequestsRepository.findOne({where: {id: id}})
    if (!loanRequest) {
      throw new HttpException(
        'Заявки по такому id не найдено',
        HttpStatus.NOT_FOUND,
      );
    }
    loanRequest.request_status = 'positive'
    return await this.loanRequestsRepository.save(loanRequest)
  }

  async setNegativeLoanRequests (id: number) {
    const loanRequest = await this.loanRequestsRepository.findOne({where: {id: id}})
    if (!loanRequest) {
      throw new HttpException(
        'Заявки по такому id не найдено',
        HttpStatus.NOT_FOUND,
      );
    }
    loanRequest.request_status = 'negative'
    return await this.loanRequestsRepository.save(loanRequest)
  }


}
