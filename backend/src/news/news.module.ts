import { Module } from "@nestjs/common";
import { TypeOrmModule } from "@nestjs/typeorm";
import { News } from "./entities/news.entity";
import { NewsService } from "./news.service";


@Module({
  imports: [
    TypeOrmModule.forFeature([News], 'export'),
  ],
  exports: [NewsService],
  providers: [NewsService],
})
export class NewsModule {}
