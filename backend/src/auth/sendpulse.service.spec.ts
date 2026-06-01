import { Test, TestingModule } from '@nestjs/testing';
import { SendPulseService } from '../services';

describe('SendPulseService', () => {
  let service: SendPulseService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [SendPulseService],
    }).compile();

    service = module.get<SendPulseService>(SendPulseService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });
});
