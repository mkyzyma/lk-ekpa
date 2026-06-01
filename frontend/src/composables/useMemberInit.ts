import { useMemberStore } from 'src/stores/modules/member'
import { computed } from 'vue'
import { Member } from 'src/types/member'

export function useMemberInit() {
  
  const memberStore = useMemberStore()
  const member = computed<Member|null>(() => memberStore.member)

  const refresh = async (done : () => void) => {
    await memberStore.initMember()
    done()
  }
  return { refresh, member }
}