import { defineStore } from 'pinia'
import { axiosAuthenticated } from 'src/boot/axios'
import { useMemberStore } from './member'
import { PaymentPayload } from 'src/types/loan'

export const useLoanStore = defineStore(
  'loan',
  {
    state: () => ({
    }),
    getters: {
      loans: () =>  useMemberStore().member?.__loans__
    },
    actions: {
      async onlinePayment (paymentPayload: PaymentPayload) {
        try {
          const {
            data: {
              formUrl
            }
          } = await axiosAuthenticated.post('member/payment', paymentPayload)
          return formUrl
        } catch (error) {
          throw new Error(`Got error in onlinePayment: ${error}`)
        }
      },

      async getPaymentList (loanId: number) {
        try {
          const {
            data
          } = await axiosAuthenticated.get(`loan/getLoanPlan?loanId=${loanId}`)
          console.log(data)
        } catch (error) {
          throw new Error(`Got error in getPaymentList: ${error}`)
        }
      }
    }
})