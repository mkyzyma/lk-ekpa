import {
  Entity,
  Index,
  PrimaryColumn,
} from 'typeorm';

import {
  IsNumber,
} from 'class-validator';

@Entity('agreement_accept')
@Index('index_agreement_accept_member_id', ['memberID'])
export class AgreementAccept {
  @IsNumber()
  @PrimaryColumn({ type: 'int', name: 'member_id' })
  memberID: number;
}
