import fetch from 'node-fetch';
import { decode, encode } from 'iconv-lite';

import { Injectable } from '@nestjs/common';

@Injectable()
export class D7NetworkService {
  private readonly authorizationKey: string = 'aHd5ejc2NTI6ZmMxVjBqSnM=';

  public async sendSms(to: string, content: string) {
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
        'https://rest-api.d7networks.com/secure/send',
        {
          method: 'POST',
          headers: {
            'Content-Type': 'application/x-www-form-urlencoded',
            Authorization: `Basic ${this.authorizationKey}`,
          },
          body: JSON.stringify({
            to,
            from: 'EKPA',
            coding: 8,
            hex_content: decode(encode(content, 'utf16be'), 'hex'),
          }),
        },
      );
      const body = await response.text();
      const {
        data: { error },
      } = JSON.parse(body);
      if (error) {
        throw new Error(error);
      }
      console.log(`Сообщение "${content}" на номер ${to} отправлено успешно`);
    } catch (e) {
      console.error(`Сообщение "${content}" на номер ${to} не отпавлено`);
      console.error(e);
    }

    return null;
  }
}
