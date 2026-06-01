/* eslint-disable @typescript-eslint/explicit-module-boundary-types */
import { HttpException, HttpStatus, Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { AvailableFilesIOS } from './entities/availableFilesIOS.entity';

@Injectable()
export class AvailableFilesIOSService {
  constructor(
    @InjectRepository(AvailableFilesIOS, 'export')
    private readonly repositoryFileIOS: Repository<AvailableFilesIOS>,
  ) {}

  async addFileInAvailableIOS(member_id: number, filename: string) {
    const newAvailableFile = await this.repositoryFileIOS.create({
      member: member_id,
      filename: filename
    })
    await this.repositoryFileIOS.save(newAvailableFile)
  }
  async getFileInAvailableIOS(filename: string) {
    const file = await this.repositoryFileIOS.findOne({ filename: filename})
    if (!file){
      return null
    }
    return file.id
  }

  async deleteFileInAvailableIOS( filename: string) {
    const fileId = await this.getFileInAvailableIOS( filename)
    if (!fileId){
      throw new HttpException('File not found', HttpStatus.NOT_FOUND);
    }
    return await this.repositoryFileIOS.delete({id: fileId})
  }
}
