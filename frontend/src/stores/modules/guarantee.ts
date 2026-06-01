import { defineStore } from 'pinia'
import { useMemberStore } from './member'

export const useGuaranteeStore = defineStore(
  'guaranties',
  {
    state: () => ({
    }),
    getters: {
      guaranties: () =>  useMemberStore().member?.__guaranties__
    },
    actions: {
    }
})