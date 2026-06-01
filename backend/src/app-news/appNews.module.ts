import { Module } from "@nestjs/common";
import { TypeOrmModule } from "@nestjs/typeorm";
import { AppNewsService } from "./appNews.service";
import { AppNews } from "./entities/appNews.entity";


@Module({
  imports: [
    TypeOrmModule.forFeature([AppNews], 'export'),
  ],
  exports: [AppNewsService],
  providers: [AppNewsService]
})
export class AppNewsModule {}
