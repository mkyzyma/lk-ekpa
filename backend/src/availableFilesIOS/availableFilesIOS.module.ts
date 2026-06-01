import { Module } from '@nestjs/common';
import { PassportModule } from '@nestjs/passport';
import { TypeOrmModule } from '@nestjs/typeorm';
import { AvailableFilesIOSService } from './availableFilesIOS.service';
import { AvailableFilesIOS } from './entities/availableFilesIOS.entity';

@Module({
  imports: [
    TypeOrmModule.forFeature([AvailableFilesIOS], 'export')
  ],
  exports: [AvailableFilesIOSService],
  providers: [AvailableFilesIOSService  ],
})
export class AvailableFilesIOSModule {}
