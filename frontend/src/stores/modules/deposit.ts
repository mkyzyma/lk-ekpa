import { defineStore } from 'pinia'
import { useMemberStore } from './member'

export const useDepositStore = defineStore(
  'deposit',
  {
    state: () => ({
    }),
    getters: {
      deposits: () =>  useMemberStore().member?.__deposits__
    },
    actions: {
    }
})