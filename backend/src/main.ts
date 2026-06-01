import './config/aliases';

import { NestFactory } from '@nestjs/core';
import { ValidationPipe } from '@nestjs/common';
import helmet from 'helmet';
import rateLimit from 'express-rate-limit';
import fs from 'fs';
import cookieParser from 'cookie-parser';

import { ApplicationModule } from './application.module';
import { shutdownHook } from './utils';

console.log("!!! Version 3");

// Все закомментированное раскомментируй на продакшн
async function bootstrap() {
  const httpsOptions = {
    key: fs.readFileSync('/etc/ssl/lk.ekpa.key'),
    cert: fs.readFileSync('/etc/ssl/lk.ekpa.crt'),
  };

  const application = await NestFactory.create(ApplicationModule, {
    cors: {
      origin: [
        'https://lk.ekpa.ru',
        'https://www.lk.ekpa.ru',
        'capacitor://lk.ekpa.ru',
      ],
      credentials: true,
    },
    httpsOptions,
  });
  application.use(helmet());

  application.enableShutdownHooks();
  application.enableCors({
    origin: [
      'https://lk.ekpa.ru',
      'https://www.lk.ekpa.ru',
      'capacitor://lk.ekpa.ru',
    ],
    credentials: true,
  });

  application.useGlobalPipes(
    new ValidationPipe({ whitelist: true, transform: true }),
  );
  application.use(cookieParser());

  application.use(
    rateLimit({
      windowMs: 15 * 60 * 1000, // 15 minutes
      max: 500,
      message:
        'С Вашего ip адреса поступило слишком много запросов. Ваш действующий ip адрес заблокирован на 15 минут.',
    }),
  );

  shutdownHook(application);
  await application.listen(3000);
}

bootstrap();
