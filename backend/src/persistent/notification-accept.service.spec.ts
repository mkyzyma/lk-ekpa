import { Test, TestingModule } from '@nestjs/testing';
import { NotificationAcceptService } from './notification-accept.service';

describe('NotificationAcceptService', () => {
  let service: NotificationAcceptService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [NotificationAcceptService],
    }).compile();

    service = module.get<NotificationAcceptService>(NotificationAcceptService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });
});
