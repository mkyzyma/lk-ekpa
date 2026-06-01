import { forwardRef, Module } from '@nestjs/common';
import { PassportModule } from '@nestjs/passport';
import { TypeOrmModule } from '@nestjs/typeorm';
import { MemberModule } from '@src/member/member.module';
import { PersistentModule } from '@src/persistent/persistent.module';
import { AgreementAcceptService, MemberService } from '@src/services';
import { AppealController } from './appeal.controller';
import { AppealService } from './appeal.service';
import { AppealFileService } from './appealFile.service';
import { AppealMessageService } from './appealMessage.service';
import {
  Appeal,
  Status,
  Department,
  AppealMessage,
  AppealFile,
} from './entities';

@Module({
  imports: [
    TypeOrmModule.forFeature(
      [Appeal, Department, Status, AppealMessage, AppealFile],
      'export',
    ),
    forwardRef(() => MemberModule),
    PersistentModule,
    PassportModule.register({ defaultStrategy: 'jwt' }),
  ],
  exports: [AppealService],
  controllers: [AppealController],
  providers: [AppealService, AppealMessageService, AppealFileService],
})
export class AppealModule {}
