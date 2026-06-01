import { Test, TestingModule } from '@nestjs/testing';
import { DepositShareService } from './deposit-share.service';

describe('DepositShareService', () => {
  let service: DepositShareService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [DepositShareService],
    }).compile();

    service = module.get<DepositShareService>(DepositShareService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });
});
