import { Test, TestingModule } from '@nestjs/testing';
import { D7NetworkService } from '../services';

describe('D7NetworkService', () => {
  let service: D7NetworkService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [D7NetworkService],
    }).compile();

    service = module.get<D7NetworkService>(D7NetworkService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });
});
