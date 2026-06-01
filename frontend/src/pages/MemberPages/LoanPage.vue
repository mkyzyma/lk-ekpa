<script setup lang="ts">
import { useMemberInit } from 'src/composables/useMemberInit'
import { useLoanStore } from 'src/stores/modules/loan'
import LoanCard from 'src/components/cards/LoanCard.vue'
import { toRef, ref, watch } from 'vue'
import { useUtils } from 'src/stores/modules/utils'
import { useRouter } from 'vue-router'
const isMobile = toRef(useUtils(), 'isMobile')
const router = useRouter()

const { refresh } = useMemberInit()
const loans = toRef(useLoanStore(), 'loans')

const model = ref('loan')

watch(model, () => {
  router.push({ path: model.value})
})
</script>

<template>
  <q-pull-to-refresh
      @refresh='refresh'
      color="primary"
      bg-color="white"
    >
    <q-page class="q-gutter-y-md">
      <div class="row justify-center" v-if="isMobile">
        <q-btn-toggle
          v-model="model"
          class="my-custom-toggle"
          rounded
          push
          unelevated
          toggle-color="blue-grey-7"
          color="white"
          text-color="blue-grey-7"
          :options="[
            {label: 'Займы', value: 'loan'},
            {label: 'Поручительства', value: 'guarantee'}
          ]"
      />
      </div>
      <template v-if="loans.length">
      <div
        v-for="loan in loans"
        :key="loan.id"
        class="row justify-center"
        >
        <loan-card
          :loan="loan"
        />
      </div>
      </template>
      <div class="text-center text-primary text-h5" v-else>
        Займов нет
      </div>
    </q-page>
    </q-pull-to-refresh>
</template>
