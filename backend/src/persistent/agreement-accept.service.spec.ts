import { Test, TestingModule } from '@nestjs/testing';
import { AgreementAcceptService } from './agreement-accept.service';

describe('AgreementAcceptService', () => {
  let service: AgreementAcceptService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [AgreementAcceptService],
    }).compile();

    service = module.get<AgreementAcceptService>(AgreementAcceptService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });
});
