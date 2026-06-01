<script setup lang="ts">
import DepositResultCard from 'src/components/cards/DepositResultCard.vue'
import { useUtils } from 'src/stores/modules/utils'
import { toRef } from 'vue'

const isMobile = toRef(useUtils(), 'isMobile')

const formatMoney = (value) => {
  return `${(1.0 * value).toFixed(2).replace(/\d(?=(\d{3})+\.)/g, '$& ')} ₽`
}

const getDepositMonth = (sum, rate) => {
  return formatMoney((sum * (rate / 100)) / 12)
}
const getDepositThreeMonth = (sum, rate) => {
  return formatMoney((sum * (rate / 100)) / 4)
}
const getDepositYear = (sum, rate) => {
  return formatMoney((sum * (rate / 100)))
}

defineProps({
  deposits: Array,
  sum: Number
})

</script>

<template>
  <div class="deposit-result-table">
    <template v-if="!isMobile">
      <div class="deposit-result-table__header">
        <div class="dept-type header-lbl">Вид сбережений</div>
        <div class="dept-month header-lbl text-primary">1 месяц</div>
        <div class="dept-three-month header-lbl text-primary">3 месяца</div>
        <div class="dept-year header-lbl text-primary">1 год</div>
      </div>
      <div class="deposit-result-table__content">
        <div
            class="deposit-result-table__row"
            v-for="(deposit, index) in deposits"
            :key="index">
            <div class="dept-type text-primary content-lbl">{{`${deposit.name}, ${deposit.rate}%`}}</div>
            <div class="dept-month content-lbl">{{ deposit.options === 1 ? getDepositMonth(sum, deposit.rate) : '-' }}</div>
            <div class="dept-three-month content-lbl">{{ 3 >= deposit.options ? getDepositThreeMonth(sum, deposit.rate) : '-' }}</div>
            <div class="dept-year content-lbl">{{ getDepositYear(sum, deposit.rate) }}</div>
          </div>
      </div>
    </template>
    <template v-else>
      <deposit-result-card
        v-for="(deposit, index) in deposits"
        :key="index"
        :deposit="deposit"
        :sum="sum"
        />
    </template>
  </div>
</template>

<style lang="sass" scoped>
.deposit-result-table
  display: flex
  flex-direction: column
  &__header
    display: flex
    flex-direction: row
    padding: 0.5em 0
  &__row
    display: flex
    flex-direction: row
  .dept
    &-type
      width: 25%
      text-align: center
    &-month
      width: 25%
      text-align: center
    &-three-month
      width: 25%
      text-align: center
    &-year
      width: 25%
      text-align: center
  .header-lbl
    font-size: 1.3em
  .content-lbl
    font-size: 1.5em
    padding: .5em 0
</style>