<script setup lang="ts">
import { ref, toRef } from 'vue'
import FormCalcDeposit from 'src/components/forms/FormCalcDeposit.vue'
import DepositResultTable from 'src/components/tables/DepositResultTable.vue'
import { useUtils } from 'src/stores/modules/utils'

const sum = ref(1000)

const setDepositSum = (val) => sum.value = val

const preDeposits = toRef(useUtils(), 'deposits')

const deposits = preDeposits.value.map(item => {
  return {
    ...item,
    options: +item.month
  }
})

</script>

<template>
  <q-page class="deposit-calculator">
      <h1 class="deposit-calculator__title page-title">Калькулятор сбережений</h1>
      <form-calc-deposit
        :sum="sum"
        @setDepositSum="setDepositSum"
      />
      <div class="text-primary input-label text-center deposit-result-ttl">Выплата компенсации</div>
      <deposit-result-table
        :deposits="deposits"
        :sum="sum"
      />
  </q-page>
</template>

<style lang="sass" scoped>
.deposit-calculator
  display: flex
  flex-direction: column
.deposit-result-ttl
  margin-bottom: 1em
</style>