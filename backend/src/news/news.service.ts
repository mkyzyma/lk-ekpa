import { BadRequestException, HttpException, HttpStatus, Injectable } from "@nestjs/common";
import { InjectRepository } from "@nestjs/typeorm";
import { Repository } from "typeorm";
import { CreateNewsDto } from "./DTOs/createNews.dto";
import { News } from "./entities/news.entity";


@Injectable()
export class NewsService {
  constructor(@InjectRepository(News, 'export')
  private NewsRepository:Repository<News>){}

  async create(news: CreateNewsDto):Promise<News>{
    const News = await this.NewsRepository.create(news);
    return await this.NewsRepository.save(News)
  }

  async deleteNewsById(id){
    const news = await this.NewsRepository.find({where: {id: id}})
    return await this.NewsRepository.remove(news)
  }

  async getAllNews():Promise<News[]>{
    return await this.NewsRepository.find()
  }

  async findAll(take: number = 10, skip: number = 0) {
    const [data, total] = await this.NewsRepository.findAndCount({ order: { id: "DESC" }, take, skip  } );
    return { data, total };
  }
}
