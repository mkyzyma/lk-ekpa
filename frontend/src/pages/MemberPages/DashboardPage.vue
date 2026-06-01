<script setup lang="ts">
import MemberCard from 'src/components/cards/MemberCard.vue'
import NewsBlock from 'src/components/blocks/NewsBlock.vue'
import { computed } from 'vue'
import { useMemberInit } from 'src/composables/useMemberInit'
import { MemberCardData } from 'src/types/member'

const { member, refresh } = useMemberInit()

const memberCardData = computed<MemberCardData>(() => {
  const { id, displayName, joinDate} = member.value
  return {
    id,
    displayName,
    joinDate
  }
})
</script>

<template>
  <q-page>
    <q-pull-to-refresh
      @refresh='refresh'
      color="primary"
      bg-color="white"
    >
      <div class="dashboard-page row">
        <div class="column col-4 col-md-4 col-sm-12 col-xs-12">
          <member-card :mainData="memberCardData"/>
        </div>
        <div class="column col-8 col-md-8 col-sm-12 col-xs-12">
          <news-block/>
        </div>
      </div>
    </q-pull-to-refresh>
  </q-page>
</template>