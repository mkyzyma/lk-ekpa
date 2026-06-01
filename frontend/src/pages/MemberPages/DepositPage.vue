<script setup lang="ts">
import { useMemberInit } from 'src/composables/useMemberInit'
import { useDepositStore } from 'src/stores/modules/deposit'
import DepositCard from 'src/components/cards/DepositCard.vue'
import { toRef } from 'vue'
const { refresh } = useMemberInit()

const deposits = toRef(useDepositStore(), 'deposits')

</script>

<template>
  <q-pull-to-refresh
      @refresh='refresh'
      color="primary"
      bg-color="white"
    >
    <q-page class="q-gutter-y-md">
      <template  v-if="deposits.length">
      <div
        class="row justify-center"
        v-for="deposit in deposits"
        :key="deposit.id"
      >
        <deposit-card
          :deposit="deposit"
        />
      </div>
      </template>
      <div class="full-width text-center text-primary text-h5" v-else>
        Сбережений нет
      </div>
    </q-page>
    </q-pull-to-refresh>
</template>
