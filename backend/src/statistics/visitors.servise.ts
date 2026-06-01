import { Injectable } from "@nestjs/common";
import { InjectRepository } from "@nestjs/typeorm";
import { Between, Repository } from "typeorm";
import { Visitors } from "./entities/visitors.entity";

@Injectable()
export class VisitorsService {
  constructor(
    @InjectRepository(Visitors, 'export')
    private readonly repositoryVisitors: Repository<Visitors>,
  ) {}
  public async addVisitor () {
    let today = new Date()
    const dd = today.getDate()
    const mm = today.getMonth() + 1
    const yyyy = today.getFullYear()
    const currentDate = '' + yyyy + '-' + (mm <= 9 ? '0' + mm : mm) + '-' + (dd <= 9 ? '0' + dd : dd)
    const visitedId = await this.getIdCurrentDate(currentDate)

    if(visitedId === null) {
      this.createVisitors(currentDate)
    } else {
      this.plusVisitorCounter(currentDate)
    }
  }

  public async getIdCurrentDate (currentDate) {
    const visitedId = await this.repositoryVisitors.findOne({visitedDate: currentDate})
    if (!visitedId){
      return null
    }
    return visitedId.id
  }

  public async createVisitors (currentDate) {
      const newVisitor = await this.repositoryVisitors.create({
        visitedDate: currentDate,
        visitedCounter: 1
      })
      await this.repositoryVisitors.save(newVisitor)
  }

  public async plusVisitorCounter (currentDate) {
    const visitors = await this.repositoryVisitors.findOne({visitedDate: currentDate})
    visitors.visitedCounter ++
    await this.repositoryVisitors.save(visitors)
  }

  public async getLastDaysStatistics (days) {
    const statistics = await this.repositoryVisitors.find({
      take: days,
      order :{
        visitedDate: "DESC"
      }
    })
    return statistics
  }

  public async getVisitorsToday () {
    const today = new Date();
    const dd = String(today.getDate()).padStart(2, '0');
    const mm = String(today.getMonth() + 1).padStart(2, '0'); //January is 0!
    const yyyy = today.getFullYear();
    const todayString = yyyy + '-' +  mm + '-' + dd
    const result = await this.repositoryVisitors.findOne({visitedDate: todayString})
    if (!result) {
      return 0
    }

    return result.visitedCounter
  }

  public async getStatisticsVisitorsPeriod (start, finish) {
    let startId = await this.repositoryVisitors.findOne({visitedDate: start})
    if (!startId) {
      // start = start.toString().substr(0, 8) + (+start.slice(-2)+1)
      return {
        forChart: '404'
      }
      // startId = await this.repositoryVisitors.findOne({visitedDate: start })
    }

    const finishId = await this.repositoryVisitors.findOne({visitedDate: finish})
    if (!finishId) {
      return {
        forChart: '404'
      }
    }

    const getvisitorsPeriod = await this.repositoryVisitors.find( {id: Between(startId.id, finishId.id) } )
    //  insert into visitors (visited_counter, visited_date) values (0, '2021-08-08') в случае если никто не заходил, сделаем скрипт инсерт апдейт такого типа, который в базу будет забивать
    return {
      forChart: getvisitorsPeriod
    }
  }
}
