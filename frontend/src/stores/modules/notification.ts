import { defineStore, mapWritableState } from 'pinia'
import { Notify } from 'quasar'
import { axiosAuthenticated } from 'src/boot/axios'
import handleError from 'src/boot/handleError'

export const useNotificationStore = defineStore(
  'notification',
  {
    state: () => ({
      notifications: [],
      downloadingPDF: false
    }),
    getters: {
      unreadedNotifications: (state) => state.notifications.filter(message => !message.is_readed),
      readedNotifications: (state) => state.notifications.filter(message => message.is_readed),
      notificationLength: (state) => state.notifications.filter(message => !message.is_readed).length
    },
    actions: {
      async initMessage () {
        try {
          const {
            data
          } = await axiosAuthenticated.get('member/notify')
          this.notifications = data
        } catch (error) {
          throw new Error(`Got error in initMessage: ${error}`)
        }
      },
      
      async downloadPdfFile (filename: string) {
        try {
          this.downloadingPDF = true
          await axiosAuthenticated.post('member/file',
            {
              filename: filename
            },
            {
              headers: {
                'Content-Type': 'application/json',
                Accept: 'application/pdf'
              },
              responseType: 'blob'
            }).then((response) => {
            const blob = new Blob([response.data], { type: 'application/pdf' })
            const objectUrl = window.URL.createObjectURL(blob)
            window.open(objectUrl)
          }).catch((error) => {
            Notify.create({
              message: 'Файл не найден',
              color: 'red-8'
            })
          })
          this.downloadingPDF = false
        } catch (error) {
          Notify.create({
            message: 'Файл не найден',
            color: 'red-8'
          })
          return Promise.reject(error)
        }
      },
      async readAllNotification () {
        try {
          const { data } = await axiosAuthenticated.post('member/readAllNotify')
          this.notifications = data
        } catch (error) {
          handleError(error)
          return Promise.reject(error)
        }
      },
    }
})