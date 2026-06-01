import fetch from 'node-fetch';

import { Injectable } from '@nestjs/common';
import {
  init,
  listAddressBooks,
  smsAddPhones,
  smsUpdatePhonesVariables,
} from 'sendpulse-api';

import configuration from '../configuration';

@Injectable()
export class SendPulseService {
  constructor() {
    init(
      configuration.sendpulse.userID,
      configuration.sendpulse.secret,
      '/tmp/',
      () => console.log,
    );
  }

  public async sendSms(to: string, code: string): Promise<void> {
    if (!to) {
      console.error('Номер телефона не задан');
      return null;
    }

    if (!code) {
      console.error('Код не задан');
      return null;
    }

    return listAddressBooks((listAddressBooksResult) => {
      console.error({ listAddressBooksResult });
      if (listAddressBooksResult.error_code) {
        return Promise.reject(
          new Error(`SendPulse api вернул ошибку ${listAddressBooksResult.error_code}`),
        );
      }
      const verificationAddressBook = listAddressBooksResult.filter((x) => x.name === 'verification')[0];
      console.log(`Адресная книга verification получена успешно ${JSON.stringify(verificationAddressBook)}`);

      const variables = [{
        name: 'verification_code',
        type: 'string',
        value: code,
      }];

      smsAddPhones(
        (smsAddPhonesResult) => {
          if (smsAddPhonesResult.is_error) {
            return Promise.reject(
              new Error(`SendPulse api вернул ошибку ${smsAddPhonesResult.message}`),
            );
          }
          if (smsAddPhonesResult.result) {
            console.error(smsAddPhonesResult);
            const { counters: { added, exists } } = smsAddPhonesResult;
            if (added > 0 || exists > 0) {
              return smsUpdatePhonesVariables(
                (smsUpdatePhonesVariablesResult) => {
                  if (smsUpdatePhonesVariablesResult.is_error) {
                    return Promise.reject(
                      new Error(`SendPulse api вернул ошибку ${smsUpdatePhonesVariablesResult.message}`),
                    );
                  }
                  console.log(`Регистрация телефонного номера в адресной книге ${verificationAddressBook.id} прошла успешно ${JSON.stringify(smsAddPhonesResult)}`);
                  return Promise.resolve();
                },
                verificationAddressBook.id,
                [to],
                variables,
              );
            }
          }
          return Promise.reject();
        },
        verificationAddressBook.id,
        [to],
      );
    }, undefined, undefined);
  }
  public async sendSmsNotififcation(to: string, date: string, count: string): Promise<void> {
    if (!to) {
      console.error('Номер телефона не задан');
      return null;
    }

    if (!date) {
      console.error('Дата не задана');
      return null;
    }

    if (!count) {
      console.error('нет уведомлений');
      return null;
    }

    return listAddressBooks((listAddressBooksResult) => {
      console.error({ listAddressBooksResult });
      if (listAddressBooksResult.error_code) {
        return Promise.reject(
          new Error(`SendPulse api вернул ошибку ${listAddressBooksResult.error_code}`),
        );
      }
      const verificationAddressBook = listAddressBooksResult.filter((x) => x.name === 'notification')[0];
      console.log(`Адресная книга notificatin получена успешно ${JSON.stringify(verificationAddressBook)}`);

      const variables = [{
        name: 'notification_date',
        type: 'string',
        value: date,
      },
      {
        name: 'notification_count',
        type: 'string',
        value: count,
      }
    ];

      smsAddPhones(
        (smsAddPhonesResult) => {
          if (smsAddPhonesResult.is_error) {
            return Promise.reject(
              new Error(`SendPulse api вернул ошибку ${smsAddPhonesResult.message}`),
            );
          }
          if (smsAddPhonesResult.result) {
            console.error(smsAddPhonesResult);
            const { counters: { added, exists } } = smsAddPhonesResult;
            if (added > 0 || exists > 0) {
              return smsUpdatePhonesVariables(
                (smsUpdatePhonesVariablesResult) => {
                  if (smsUpdatePhonesVariablesResult.is_error) {
                    return Promise.reject(
                      new Error(`SendPulse api вернул ошибку ${smsUpdatePhonesVariablesResult.message}`),
                    );
                  }
                  console.log(`Регистрация телефонного номера в адресной книге ${verificationAddressBook.id} прошла успешно ${JSON.stringify(smsAddPhonesResult)}`);
                  return Promise.resolve();
                },
                verificationAddressBook.id,
                [to],
                variables,
              );
            }
          }
          return Promise.reject();
        },
        verificationAddressBook.id,
        [to],
      );
    }, undefined, undefined);
  }
}
