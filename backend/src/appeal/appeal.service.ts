import { HttpException, HttpStatus, Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Member } from '@src/entities';
import { MemberService } from '@src/services';
import { Repository } from 'typeorm';
import { AppealMessageService } from './appealMessage.service';
import { CreateAppealDto } from './DTOs/createAppeal.dto';
import { Appeal, Department, Status } from './entities';

@Injectable()
export class AppealService {
  constructor(
    @InjectRepository(Appeal, 'export')
    private AppealRepository: Repository<Appeal>,

    @InjectRepository(Status, 'export')
    private StatusRepository: Repository<Status>,

    @InjectRepository(Department, 'export')
    private DepartmentRepository: Repository<Department>,

    private readonly memberService: MemberService,

    private readonly appealMessageService: AppealMessageService,
  ) {}

  // ********** Appeals **************
  async getAllAppeals(memeberId): Promise<Appeal[]> {
    return await this.AppealRepository.find({
      where: { member: memeberId },
      relations: ['status', 'department'],
      order: { id: 'DESC' },
    });
  }

  async getAppealbyMemberId(id: number, member) {
    const appeal: Appeal = await this.AppealRepository.findOne({
      where: {
        member: member.id,
        id,
      },
    });
    return appeal;
  }

  async createAppeal(appeal: CreateAppealDto, member: Member, files) {
    const status = await this.getStatusById(1);
    const department = await this.getDepartmentById(appeal.department);
    const createdAppeal = {
      ...appeal,
      department: department,
      status: status,
      member: member.id,
    };
    const appealIsCreated = await this.AppealRepository.create({
      ...createdAppeal,
    });
    const appealForFilling = await this.AppealRepository.save(appealIsCreated);
    await this.appealMessageService.createAppealMessageForUser(
      appealForFilling,
      appeal.message,
      files,
    );
    return appealForFilling;
    // нужно еще прокинуть файлы
  }

  // async createAppeal(new_appeal: CreateAppealDto, member) {
  //   const status = await this.getStatusById(1)
  //   const department = await this.getDepartmentById(new_appeal.department)

  //   const appealForCreate = {
  //     ...new_appeal,
  //     department: department,
  //     status: status,
  //     member: member
  //   }
  //   const appeal = await this.AppealRepository.create({ ...appealForCreate })
  //   return await this.AppealRepository.save(appeal)
  // }

  // **********************************

  // *********** Status **************
  async getAllStatuses(): Promise<Status[]> {
    return await this.StatusRepository.find();
  }

  async getStatusById(id) {
    const status = await this.StatusRepository.findOne(id);
    if (!status) {
      throw new HttpException(
        'Такого статуса не существует',
        HttpStatus.NOT_FOUND,
      );
    }
    return status;
  }

  async createStatus(new_status) {
    const status = await this.StatusRepository.create(new_status);
    return await this.StatusRepository.save(status);
  }
  // *************************************/

  // *********** Departments **************
  async getAllDepartments(): Promise<Department[]> {
    return await this.DepartmentRepository.find();
  }

  async getDepartmentById(id) {
    const department = await this.DepartmentRepository.findOne(id);
    if (!department) {
      throw new HttpException(
        'Такого ведомства не существует',
        HttpStatus.NOT_FOUND,
      );
    }
    return department;
  }

  async createDepartment(new_department) {
    const department = await this.DepartmentRepository.create(new_department);
    return await this.DepartmentRepository.save(department);
  }
  // ***************************************
}
