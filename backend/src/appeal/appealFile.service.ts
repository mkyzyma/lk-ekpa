import { Injectable } from "@nestjs/common";
import { InjectRepository } from "@nestjs/typeorm";
import { Repository } from "typeorm";
import { AppealFile, AppealMessage } from "./entities";

@Injectable()
export class AppealFileService {
  constructor(
    @InjectRepository(AppealFile, 'export')
    private AppealFileRepository: Repository<AppealFile>
  ) { }

  async createFile(file, message: AppealMessage) {
    const createdFile = await this.AppealFileRepository.create(
      {
        message,
        filename: file.filename
      }
    )
    return await this.AppealFileRepository.save(createdFile)
  }
  async getFileByMessage(message : AppealMessage) {
    const files = await this.AppealFileRepository.find({ message })
    return files
    
  }
}