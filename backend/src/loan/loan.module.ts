import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { PassportModule } from '@nestjs/passport';

import { Loan, LoanPledge, LoanShare } from '../entities';
import { LoanShareService } from './loan-share.service';
import { LoanRateService } from './loan-rate.service';
import { LoanRate } from './entities';
import { LoanController } from './loan.controller';
import { LoanService } from './loan.service';
import { PersistentModule } from '@src/persistent/persistent.module';

@Module({
  imports: [
    TypeOrmModule.forFeature([Loan, LoanPledge, LoanShare, LoanRate], 'export'),
    PersistentModule,
    PassportModule.register({ defaultStrategy: 'jwt' }),
  ],
  controllers: [LoanController],
  exports: [LoanShareService, LoanRateService, LoanService],
  providers: [LoanShareService, LoanRateService, LoanService],
})
export class LoanModule {}
