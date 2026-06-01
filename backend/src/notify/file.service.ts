/* eslint-disable @typescript-eslint/explicit-module-boundary-types */
import { HttpException, HttpStatus, Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { File, Notify } from './entities';

@Injectable()
export class FileService {
  constructor(
    @InjectRepository(File, 'export')
    private readonly repositoryFile: Repository<File>,
  ) {}

  async getFileByName(memberId: number, fileName: string) {
    try {
      const file = await this.repositoryFile
        .createQueryBuilder()
        .select()
        .where('member = :memberId', { memberId })
        .andWhere('filename = :fileName', { fileName })
        .getOne();

      if (!file) {
        throw new HttpException('File not found', HttpStatus.NOT_FOUND);
      }
      return file;
    } catch (error) {
      throw new HttpException(error, HttpStatus.BAD_REQUEST);
    }
  }

  async getFileByNameForAdmin(fileName: string) {
    try {
      const file = await this.repositoryFile
        .createQueryBuilder()
        .select()
        .where('filename = :fileName', { fileName })
        .getOne();

      if (!file) {
        throw new HttpException('File not found', HttpStatus.NOT_FOUND);
      }
      return file;
    } catch (error) {
      throw new HttpException(error, HttpStatus.BAD_REQUEST);
    }
  }
}
