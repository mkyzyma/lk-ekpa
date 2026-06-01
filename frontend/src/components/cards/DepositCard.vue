<script setup lang="ts">
import type { Deposit } from 'src/types/member'
interface Props {
  deposit: Deposit
}
enum DepositName {
  'Юбилейный' = 'Юбилейный',
  'Сбер.Пенсионный' = 'Пенсионный',
  'Сбер.12мес.ф.' = 'Сберегательный 12 месяцев'
}

const { deposit } = defineProps<Props>()
</script>

<template>
  <q-card
    class="deposit-card q-pa-md col-8 col-lg-8 col-md-10 col-sm-10 col-xs-12 text-white"
    flat
  >
    <q-card-section class="deposit-card__main-info q-pa-xs row justify-between ">
      <div>
        <p class="amount text-weight-bolder ">{{ $filters.formatMoney(deposit.amount) }}</p>
        <p class="name text-weight-bold q-mb-sm">{{ DepositName[deposit.description] }} </p>
      </div>
      <div class="column items-center">
        <p class="rate text-weight-bolder q-mb-none">{{ deposit.interestRate }}% </p>
        <p class="rate-text text-weight-bold">годовых</p>
      </div>
    </q-card-section> 
    <q-card-section class="q-pa-xs text-weight-bold text-h6">
      <p class="q-mb-none">дата открытия:</p>
      <p class="text-weight-bolder q-mb-none">{{ $filters.dateFormat(deposit.createdAt) }}</p>
    </q-card-section>
    <q-card-section class="q-pa-xs">
      <p class="text-h6 text-weight-bold text-center q-mb-xs">следующая выплата:</p>
      <p class="row justify-around text-weight-bolder text-h6 q-mb-none">
        <span class="q-px-sm">{{ $filters.dateFormat(deposit.calculationDate) }}</span>
        <span class="q-px-sm">+ {{ $filters.formatMoney(deposit.calculationSum) }}</span>
      </p>
    </q-card-section>
  </q-card>
</template>

<style lang="sass" scoped>
.deposit-card
  border-radius: 5px
  background: linear-gradient(135deg, $primary 0%, $green-6 70%, $green-3 100%)
  transition: all .3s ease
  &:hover
    transform: scale(1.01)
  &__main-info
    .amount
      font-size: 3rem
      line-height: 1
      @media screen and (max-width: 500px)
        font-size: 2.5rem
      @media screen and (max-width: 400px)
        font-size: 2rem
    .name
      font-size: 2rem
      line-height: 1
      @media screen and (max-width: 500px)
        font-size: 1.5rem
      @media screen and (max-width: 400px)
        font-size: 1.3rem
    .rate
      font-size: 3rem
      line-height: 1
      @media screen and (max-width: 500px)
        font-size: 2.5rem
      @media screen and (max-width: 400px)
        font-size: 2rem
    .rate-text
      font-size: 1.5rem
      line-height: 1
      @media screen and (max-width: 500px)
        font-size: 1rem
      @media screen and (max-width: 400px)
        font-size: .8rem

</style>