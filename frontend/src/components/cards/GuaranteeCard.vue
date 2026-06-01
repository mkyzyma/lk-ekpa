<script setup lang="ts">
import { computed, ref } from 'vue'
import ExpandTransition from 'src/components/UI/ExpandTransition.vue'
const props = defineProps({
  guarantee: Object
})

import { LoanName } from 'src/types/loan/LoanNames'

const visiblePaymentDetails = ref<boolean>(false)
const visiblePaymentListPopup = ref<boolean>(false)

const normalizedOwnerName = computed<string>(() => props.guarantee.__member__.displayName.toLowerCase().split(' ').map(n => `${n[0].toUpperCase()}${n.slice(1)}`).join(' '))
const paymentAmount = computed<number>(() => props.guarantee.paymentDebtMain + props.guarantee.paymentDebtPercent + props.guarantee.paymentMain + props.guarantee.paymentPercent)

</script>

<template>
  <q-card class="guarantee-card q-pa-md col-8 col-lg-8 col-md-10 col-sm-10 col-xs-12 text-white">
    <q-card-section class="guarantee-card__main-info q-pa-xs row justify-between ">
      <div>
        <p class="amount text-weight-bolder q-mb-sm">{{ $filters.formatMoney(guarantee.amount) }}</p>
        <p class="name text-weight-bold q-mb-sm">{{ LoanName[guarantee.description] }} </p>
      </div>
      <div class="column items-center">
        <p class="rate text-weight-bolder q-mb-none">{{ guarantee.interestRate }}% </p>
        <p class="rate-text text-weight-bold ">годовых</p>
      </div>
    </q-card-section>
    <q-card-section class="guarantee-card__additional-info text-weight-bold text-h6 q-px-xs q-pb-none q-pt-xs">
      <p class="q-mb-none">№ договора: {{ guarantee.contractNumber }}</p>
      <p class="q-mb-none">дата открытия: {{ $filters.dateFormat(guarantee.createdAt) }}</p>
      <p class="q-mb-none">дата окончания: {{ $filters.dateFormat(guarantee.expirationDate) }}</p>
      <p class="q-mb-none">остаток: {{ $filters.formatMoney(guarantee.remains) }}</p>
    </q-card-section>
    <q-card-section
      class="q-px-xs q-pb-xs q-pt-none guarantee-card__owner"
      >
      <div class="q-mb-xs row main ">
        <span class="text-weight-bold q-mr-sm">владелец займа:</span>
        <span class="owner-name q-px-sm row items-center">
          <q-icon name="o_account_circle" />
          <span class="q-ml-xs">{{ normalizedOwnerName }}</span>
        </span>
        </div>
    </q-card-section>
    <q-card-section class="q-pa-xs">
      <p class="text-h6 text-weight-bold text-center q-mb-xs">следующий платеж:</p>
      <p class="row justify-around text-weight-bolder text-h6 q-mb-none">
        <span class="q-px-sm">{{ $filters.dateFormat(guarantee.paymentDate) }}</span>
        <span class="q-px-sm">{{ $filters.formatMoney(paymentAmount) }}</span>
      </p>
      <p
        class="payment-details__btn text-center q-mb-none cursor-pointer"
        @click="visiblePaymentDetails = !visiblePaymentDetails"
      >
        {{ `${!visiblePaymentDetails ? 'показать' : 'скрыть'} детали платежа` }}
      </p>
      <expand-transition>
        <div class="payment-details" v-if="visiblePaymentDetails">
          <div class="payment-details__col q-px-sm">
            <p>основной долг:</p>
            <p>{{ $filters.formatMoney(guarantee.paymentMain) }}</p>
            <template v-if="guarantee.paymentDebtMain > 0">
              <p>основной долг (задолженность):</p>
              <p>{{ $filters.formatMoney(guarantee.paymentDebtMain)}}</p>
            </template>
          </div>
          <div class="payment-details__col q-px-sm">
            <p>компенсация:</p>
            <p>{{ $filters.formatMoney(guarantee.paymentPercent) }}</p>
            <template v-if="guarantee.paymentDebtPercent > 0">
              <p>компенсация (задолженность):</p>
              <p>{{ $filters.formatMoney(guarantee.paymentDebtPercent)}}</p>
            </template>
          </div>
        </div>
      </expand-transition>
    </q-card-section>
    <!-- <q-separator
      color="white"
      style="opacity: .2"
    />
    <q-card-section class="text-weight-bold text-h6 q-pb-none q-pt-md row justify-around">
      <q-btn
        outline
        color="white"
        label="график платежей"
        @click="visiblePaymentListPopup = true"
      />
    </q-card-section> -->
  </q-card>
</template>

<style lang="sass" scoped>
.guarantee-card
  border-radius: 5px
  background: linear-gradient(135deg, #283048, #859398)
  transition: all .3s ease
  &:hover
    transform: scale(1.01)
  .owner-name
    border: 1px solid #fff
    border-radius: 25px
    cursor: pointer
    line-height: 1.5rem
    font-size: .85rem
    margin: .2rem .5rem
    min-height: 17.5px
    @media screen and (max-width: 400px)
      font-size: .6rem
      line-height: 1
    &:hover
      color: #283048
      background-color: #fff
  .payment-details
    display: flex
    flex-direction: row
    font-size: 1rem
    &__col
      display: flex
      flex-direction: column
      align-items: center
      flex-basis: 50%
      p
        padding-bottom: .3rem
        margin-bottom: 0
    &__btn
      border-radius: 25px
      padding: .2rem 0 .5rem 0
      font-size: 1rem
      &:hover
        text-shadow: 5px 5px 10px black
  &__main-info
    display: flex
    flex-direction: row
    justify-content: space-between
    @media screen and (max-width: 500px)
      text-align: center
      flex-direction: column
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
        margin-bottom: .7rem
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
  &__additional-info
    font-size: 1.25rem
    @media screen and (max-width: 400px)
      font-size: 1rem
  &__owner
    .main
      font-size: 1.25rem
      @media screen and (max-width: 400px)
        font-size: 1rem
</style>