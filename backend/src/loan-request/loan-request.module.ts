import { Module } from "@nestjs/common";
import { TypeOrmModule } from "@nestjs/typeorm";
import { LoanRequests } from "./entities/loan-request.entity";
import { LoanRequestService } from "./loan-request.service";


@Module({
  imports: [
    TypeOrmModule.forFeature([LoanRequests], 'export'),
  ],
  exports: [LoanRequestService],
  providers: [LoanRequestService],
})
export class LoanRequestModule {}
