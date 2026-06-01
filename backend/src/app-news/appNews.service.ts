import { BadRequestException, HttpException, HttpStatus, Injectable } from "@nestjs/common";
import { InjectRepository } from "@nestjs/typeorm";
import { Repository } from "typeorm";
import { CreateAppNewsDto } from "./DTOs/createAppNews.dto";
import { AppNews } from "./entities/appNews.entity";


@Injectable()
export class AppNewsService {
  constructor(@InjectRepository(AppNews, 'export')
  private AppNewsRepository:Repository<AppNews>){}

  async create(appNew: CreateAppNewsDto): Promise<AppNews>{
    const checkNewsID = await this.AppNewsRepository.findOne(appNew.id)
    if (checkNewsID) {
      throw new HttpException("Попробуйте другой ID, этот уже занят.", HttpStatus.CONFLICT);
      
    }
    const News = await this.AppNewsRepository.create(appNew);
    return await this.AppNewsRepository.save(News)
  }

  async deleteNewsById(id){
    const news = await this.AppNewsRepository.find({where: {id: id}})
    return await this.AppNewsRepository.remove(news)
  }

  async getAllNews():Promise<AppNews[]>{
    return await this.AppNewsRepository.find()
  }

  async updateAppNewsById(oldID: number, newID: number) {
    const checkNewID = await this.AppNewsRepository.findOne(newID)
    if (checkNewID) {
      throw new HttpException('введенный ID уже занят другой новостью', HttpStatus.CONFLICT);
    }
    const editedNewsID = await this.AppNewsRepository.findOne(oldID)

    if (!editedNewsID) {
      throw new HttpException('Что-то пошло не так, обновите страницу и попробуйте еще раз', HttpStatus.NOT_FOUND);
    }

    editedNewsID.id = newID
    const newsApp = await this.AppNewsRepository.update(oldID, editedNewsID)
    if (!newsApp.affected) {
      throw new HttpException('Что-то пошло не так, обновите страницу и попробуйте еще раз', HttpStatus.NOT_FOUND);
    }
    return {
      message: 'success updating!'
    }
  }
}
