import { defineStore } from 'pinia';
import { useMemberStore } from './member';
import { axiosAuthenticated } from 'src/boot/axios'
import handleError from 'src/boot/handleError';

export const useUtils = defineStore(
  'utils',
  {
    state: () => ({
      isMobile: false,
      loanRates: [],
      deposits: [],
    }),
    getters: {
      memberPhone: () => useMemberStore().member?.phone
    },
    actions: {
      setMobile (isMobile: boolean) {
        this.isMobile = isMobile
      },
      async getLoanRates () {
        try {
          // useMemberStore().loading = true
          const { data } = await axiosAuthenticated.get('loan/getRates')
          this.loanRates = data
          // useMemberStore().loading = false
        } catch (error) {
          handleError(error)
        } finally{
            // useMemberStore().loading = false
          }
      },
      async getDepositRates() {
        try {
          const { data } = await axiosAuthenticated.get('deposit/getRates')
          this.deposits = data
        } catch (error) {
          handleError(error)
        }
      }
    }
  })