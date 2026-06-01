

import { Injectable } from '@nestjs/common';

import fetch from 'node-fetch';

import configuration from '../configuration';

@Injectable()
export class GreenSmsService {
  public async sendSms(to: string, content: string) {
    console.log('greenSms');
    
    if (!to) {
      console.error('Номер телефона не задан');
      return null;
    }

    if (!content) {
      console.error('Текст сообщения не задан');
      return null;
    }
    
    try {
      const response = await fetch(
        'https://api3.greensms.ru/sms/send',
        {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            Authorization: `Bearer ${configuration.greenSMS.token}`,
          },
          body: JSON.stringify({
            from: 'KSP EKPA',
            to,
            txt: `${content}`
          }),
        },
      );
      
      console.log(`Сообщение "${content}" на номер ${to} отправлено успешно`);
    } catch (e) {
      console.error(`Сообщение "${content}" на номер ${to} не отпавлено`);
      console.error(e);
    }

    return null;
  }
}
