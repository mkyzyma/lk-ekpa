import { Test, TestingModule } from '@nestjs/testing';
import { MemberService } from './member.service';

describe('MemberService', () => {
  let service: MemberService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [
        MemberService,
      ],
    }).compile();

    service = module.get<MemberService>(MemberService);
  });

  describe('getMemberByPhone', () => {
    it('should call repository with given phone number', async () => {
      const phone = '79963294252';
      const member = await service.getMemberByPhone(phone);
      expect(member).toBeDefined();
    });
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });
});
