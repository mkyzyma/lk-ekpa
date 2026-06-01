import { defineStore } from 'pinia';
import { Notify } from 'quasar';
import { axiosUnauthenticated, axiosAuthenticated } from 'src/boot/axios';
import { AuthRequestLogin, AuthRequestVerificationCode } from 'src/types/auth';
import handleError from 'src/boot/handleError';

export const useAuthStore = defineStore(
  'auth',
  {
    state: () => ({
      accessToken: null,
    }),
    actions: {
      async sendVerificationCode (payload: AuthRequestVerificationCode) {
        try {
          await axiosUnauthenticated.post(
            'auth/phone-send-verification-code',
            payload
          )          
          Notify.create({
            message: 'на ваш номер телефона отправлено смс с кодом подтверждения',
            color: 'green-8'
          })
        } catch (error) {
          handleError(error)
          return Promise.reject(error)
        }
      },
      async resendVerificationCode (payload: AuthRequestVerificationCode) {
        try {
          await axiosUnauthenticated.post(
            'auth/phone-resend-verification-code',
            payload
          )
        } catch (error) {
          handleError(error)
          return Promise.reject(error)
        }
      },
      async login (payload: AuthRequestLogin) {
        try {
          await axiosUnauthenticated.post(
            'auth/login',
            payload
          )
        } catch (error) {
          handleError(error)
          return Promise.reject(error)
        }
      },
      async logout () {
        await axiosAuthenticated.post('auth/logout')
        localStorage.removeItem('showedNewsApp')
        this.router.replace({ path: 'login' })
        this.accessToken = null
      },
      async refreshAccessToken () {
        const {
          data: {
            accessToken
          }
        } = await axiosAuthenticated.post('auth/refresh-token')
        this.accessToken = accessToken
      },
      async acceptAgreements () {
        try {
          const {
            data: {
              accessToken
            }
          } = await axiosAuthenticated.post('auth/refresh-token')
          this.accessToken = accessToken
          await axiosAuthenticated.post('agreement')
          this.router.replace({ name: 'dashboard' })
        } catch (error) {
          handleError(error)
          return Promise.reject(error)
        }
      },
    }
  });