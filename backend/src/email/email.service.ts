import { Injectable } from "@nestjs/common";
import { InjectRepository } from "@nestjs/typeorm";
import { Repository } from "typeorm";
import { Email } from "./entities/email.entity";

@Injectable()
export class EmailService {
  constructor(
    @InjectRepository(Email, 'export')
    private readonly repositoryEmail: Repository<Email>,
  ) {
  }

  async createEmail(member: number, email: string) {
    const createdEmail = await this.repositoryEmail.create({ member, email })
    return await this.repositoryEmail.save(createdEmail)
  }

  async getEmailByMemberId(id: number) {
    return await this.repositoryEmail.findOne({member: id})
  }
}