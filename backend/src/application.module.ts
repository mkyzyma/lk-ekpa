/* eslint-disable linebreak-style */
import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { BullModule } from '@nestjs/bull';

import { ConfigModule } from '@nestjs/config';
import configuration from './configuration';
import { MemberModule } from './member/member.module';
import { AuthModule } from './auth/auth.module';
import { LoanModule } from './loan/loan.module';
import { DepositModule } from './deposit/deposit.module';
import { NotificationModule } from './notification/notification.module';
import { StatusModule } from './status/status.module';
import { PersistentModule } from './persistent/persistent.module';
import { NotifyModule } from './notify/notify.module';
import { StatisticsModule } from './statistics/statistics.module';
import { UserModule } from './admin/user/user.module';
import { AuthAdminModule } from './admin/auth/authAdmin.module';
import { LoanRequestModule } from './loan-request/loan-request.module';
import { PushNotificationProducerModule } from './pushNotificationProducer/pushNotificationProducer.module';
import { AvailableFilesIOSModule } from './availableFilesIOS/availableFilesIOS.module';
import { AppealModule } from './appeal/appeal.module';

/* eslint-disable */
@Module({
  imports: [
    ConfigModule.forRoot({
      // envFilePath: '.env.template'
      envFilePath: '.env'
    }),
    BullModule.forRoot({
      redis: configuration.bull.redis,
    }),
    TypeOrmModule.forRoot({
      name: 'export',
      type: 'postgres',
      host: process.env.POSTGRES_HOST,
      port: Number(process.env.POSTGRES_PORT),
      username: process.env.POSTGRES_USERNAME,
      password: process.env.POSTGRES_PASSWORD,
      database: process.env.POSTGRES_EXPORT_DATABASE,
      schema: 'public',
      synchronize: true,
      entities: [
        'dist/**/member/entities/*.entity{.ts,.js}',
        'dist/**/deposit/entities/*.entity{.ts,.js}',
        'dist/**/loan/entities/*.entity{.ts,.js}',
        'dist/**/notification/entities/*.entity{.ts,.js}',
        'dist/**/notify/entities/*.entity{.ts,.js}',
        'dist/**/statistics/entities/*.entity{.ts,.js}',
        'dist/**/admin/*/entities/*.entity{.ts,.js}',
        'dist/**/loan-request/entities/*.entity{.ts,.js}',
        'dist/**/news/entities/*.entity{.ts,.js}',
        'dist/**/app-news/entities/*.entity{.ts,.js}',
        'dist/**/availableFilesIOS/entities/*.entity{.ts,.js}',
        'dist/**/appeal/entities/*.entity{.ts,.js}',
        'dist/**/email/entities/*.entity{.ts,.js}'
      ],
      subscribers: ['dist/export-subscribers/*{.ts,.js}'],
      migrations: ['dist/export-migrations/*{.ts,.js}'],
      migrationsTableName: 'migrations_export_typeorm',
    }),
    TypeOrmModule.forRoot({
      name: 'persistent',
      type: 'postgres',
      host: process.env.POSTGRES_HOST,
      port: Number(process.env.POSTGRES_PORT),
      username: process.env.POSTGRES_USERNAME,
      password: process.env.POSTGRES_PASSWORD,
      database: process.env.POSTGRES_PERSISTENT_DATABASE,
      schema: 'public',
      synchronize: true,
      logging: true,
      entities: [
        'dist/**/auth/entities/*.entity.js',
        'dist/**/persistent/entities/*.entity{.ts,.js}',
      ],
      subscribers: ['dist/persistent-subscribers/*{.ts,.js}'],
      migrations: ['dist/persistent-migrations/*{.ts,.js}'],
      migrationsTableName: 'migrations_persistent_typeorm',
      migrationsRun: true,
    }),
    MemberModule,
    AuthModule,
    LoanModule,
    DepositModule,
    NotificationModule,
    PersistentModule,
    StatusModule,
    NotifyModule,
    StatisticsModule,
    AuthAdminModule,
    UserModule,
    LoanRequestModule,
    PushNotificationProducerModule,
    AvailableFilesIOSModule,
    AppealModule
  ],
})
export class ApplicationModule {}
