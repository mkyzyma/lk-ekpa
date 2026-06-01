import { defineStore } from 'pinia'
import { axiosAuthenticated } from 'src/boot/axios'
import { Member } from 'src/types/member'
import { useNotificationStore } from './notification'
import { useUtils } from './utils'

export const useMemberStore = defineStore(
  'member',
  {
    state: () => ({
      member: null as Member | null,
      loading: false as boolean
    }),
    getters: {
      displayName: (state): string => state.member ?  state.member.displayName : '-',
    },
    actions: {
      async initMember () {
        const { initMessage } = useNotificationStore()
        const { getDepositRates, getLoanRates } = useUtils()
        try {
          this.loading = true
          const {
            data
          } = await axiosAuthenticated.get('member')
          this.member = data
          Promise.all([
            await initMessage(),
            await getDepositRates(),
            await getLoanRates()
          ])
          this.loading = false
        } catch (error) {
          throw new Error(`Got error in initMember: ${error}`)
        }
      }
  }
})