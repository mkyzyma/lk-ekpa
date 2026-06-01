import { Test, TestingModule } from '@nestjs/testing';
import { LoanShareService } from './loan-share.service';

describe('LoanShareService', () => {
  let service: LoanShareService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [LoanShareService],
    }).compile();

    service = module.get<LoanShareService>(LoanShareService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });
});
