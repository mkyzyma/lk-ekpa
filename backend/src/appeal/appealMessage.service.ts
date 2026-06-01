import { HttpException, HttpStatus, Injectable } from "@nestjs/common";
import { InjectRepository } from "@nestjs/typeorm";
import { Repository } from "typeorm";
import { AppealFileService } from "./appealFile.service";
import { CreateMessageDto } from "./DTOs/createMessage.dto";
import { Appeal, AppealMessage } from "./entities";

@Injectable()
export class AppealMessageService {
  constructor(
    @InjectRepository(AppealMessage, 'export')
    private AppealMessageRepository: Repository<AppealMessage>,
    private readonly appealFileService: AppealFileService
  ) {}

  async createAppealMessageForUser(appeal: Appeal, message: string, files) {
    const createdMessage = await this.AppealMessageRepository.create(
      {
        isAdmin: false,
        message: message,
        appeal: appeal
      }
    )
    const messageForFilling = await this.AppealMessageRepository.save(createdMessage)
    files.forEach( async file => {
      await this.appealFileService.createFile(file, messageForFilling)
    });
    
    return messageForFilling
  }

  async getMessagesByAppeal(appeal: Appeal) {
    const messages = await this.AppealMessageRepository.find({ appeal })
    if (!messages) {
      throw new HttpException(
        'Не удалось найти сообщений по этому обращению',
        HttpStatus.NOT_FOUND,
      )
    }
    const fullMessages = []
    for (let i = 0; i < messages.length; i++) {
      const files =  await this.appealFileService.getFileByMessage(messages[i])
      if (files) {
        fullMessages.push({
          message: messages[i],
          files: files
        })
      }
    }
    return fullMessages
  }
}