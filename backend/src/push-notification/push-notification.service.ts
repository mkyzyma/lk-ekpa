import { Injectable } from '@nestjs/common';
import * as admin from 'firebase-admin';
import { ServiceAccount } from 'firebase-admin';
import * as serviceAccount from '../../push-notification-google-service.json';

@Injectable()
export class PushNotificationService {
  constructor() {
    admin.initializeApp({
      credential: admin.credential.cert(serviceAccount as ServiceAccount),
    });
  }
  

  async send(payload) {
    const { title, body, token } = payload;

    let message = {
      notification: {
        title,
        body
      },
      data: {
      },
      // android: {
      //   ttl: 3600 * 1000,
      //   notification: {
      //     icon: 'stock_ticker_update',
      //     color: '#f45342',
      //   },
      // },
      apns: {
        headers: {
          "apns-priority": "10"
        },
        payload: {
          aps: {
            "sound" : "bingbong.aiff",
            // badge: 1,
          },
        },
      },
      token: token,
    };
    // const payload = {
    //   notification: {
    //     title,
    //     body
    //   },
    //   apns: { payload: { aps: { sound: 'default', } } },
    // };
    // Promise.all([await admin.messaging().sendToDevice(token, payload)]);
    // console.log(`${this.send.name} SUCCESS. push is sended!`);

    admin.messaging().send(message)
    .then((response) => {
      // Response is a message ID string.
      // console.log('Successfully sent message:', response);
    })
    .catch((error) => {
      console.log('Error sending message:', error);
    });
  }
}
