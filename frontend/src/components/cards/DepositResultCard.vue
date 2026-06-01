<script setup lang="ts">

defineProps({
  deposit: Object,
  sum: Number
})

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

</script>

<template>
  <q-card class="deposit-result-card">
    <div class="deposit-result-card__row bordered">
      <div class="text-center dept-ttl">{{`${deposit.name}, ${deposit.rate}%`}}</div>
    </div>
    <div class="deposit-result-card__row header">
      <div class="dept-col header-lbl text-primary">1 месяц</div>
      <div class="dept-col header-lbl text-primary">3 месяца</div>
      <div class="dept-col header-lbl text-primary">1 год</div>
    </div>
    <div class="deposit-result-card__row">
      <div class="dept-col result-lbl">{{ deposit.options === 1 ? getDepositMonth(sum, deposit.rate) : '-' }}</div>
      <div class="dept-col result-lbl">{{ 3 >= deposit.options ? getDepositThreeMonth(sum, deposit.rate) : '-' }}</div>
      <div class="dept-col result-lbl">{{ getDepositYear(sum, deposit.rate) }}</div>
    </div>
  </q-card>
</template>

<style lang="sass" scoped>
.deposit-result-card
  display: flex
  flex-direction: column
  margin: .5em 0
  border: 1px solid $grey-6
  .dept-ttl
    padding: .2em 0
    font-size: 1.2em
  .bordered
    border-bottom: 1px solid $grey-6
  &__row
    display: flex
    flex-direction: row
    justify-content: space-around
    .dept-col
      width: 33%
      text-align: center
      padding: .2em 0
      @media screen and (max-width: 310px)
        font-size: .9em
        padding: .1em 0
    .result-lbl
      font-size: 1em
      @media screen and (max-width: 310px)
        font-size: .9em
</style>