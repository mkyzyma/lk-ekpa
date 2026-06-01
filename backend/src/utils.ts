import { INestApplication } from '@nestjs/common';
import { DateTime } from 'luxon';
import * as fs from 'fs';

export const formatDate = (date: Date) => {
  // console.error({ date });
  return DateTime.fromJSDate(date).toFormat('DD.MM.YYYY');
};

export const daysBetween = (
  dateA: Date,
  dateB: Date,
) => DateTime.fromJSDate(dateA).diff(DateTime.fromJSDate(dateB), 'days');

export const formatCurrency = (value) => {
  const parts = (Math.round(value * 100) / 100).toString().split('.');
  parts[0] = parts[0].replace(/\B(?=(\d{3})+(?!\d))/g, ' ');
  return parts.join('.');
};

export const checkingDir = (path) => {
  const files = fs.readdirSync(path);
  return files
}

export const declOfNum = (number, words) => {  
  return words[(number % 100 > 4 && number % 100 < 20) ? 2 : [2, 0, 1, 1, 1, 2][(number % 10 < 5) ? Math.abs(number) % 10 : 5]];
}

export const shutdownHook = (application: INestApplication) => {
  process.on('SIGINT', async () => {
    console.error('Shutdown: SIGINT received, force to shutdown');
    setTimeout(() => process.exit(1), 5000);
    await application.close();
    process.exit(0);
  });

  process.on('SIGTERM', async () => {
    console.error('Shutdown: SIGTERM received, force to shutdown');
    setTimeout(() => process.exit(1), 5000);
    await application.close();
    process.exit(0);
  });
};

export const prepareNotificationCounter = (count: number) => {
  const dec = ['новое уведомление', 'новых уведомления', 'новых уведомлений']
  if (count > 100) count = count % 100;
    if (count <= 20 && count >= 10) return dec[2];
    if (count > 20) count = count % 10;
    const result = count === 1 ? dec[0] : count > 1 && count < 5 ? dec[1] : dec[2];
    return count + ' ' +result
};
