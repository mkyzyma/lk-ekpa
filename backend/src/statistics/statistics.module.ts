import { Module } from '@nestjs/common';
import { PassportModule } from '@nestjs/passport';
import { TypeOrmModule } from '@nestjs/typeorm';

import { Visitors } from './entities/visitors.entity';
import { VisitorsService } from './visitors.servise';

@Module({
  imports: [
    TypeOrmModule.forFeature([Visitors], 'export')
  ],
  exports: [VisitorsService],
  providers: [VisitorsService],
})
export class StatisticsModule {}
