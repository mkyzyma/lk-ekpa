<script setup lang="ts">
import type { Loan } from 'src/types/member'
import ExpandTransition from 'src/components/UI/ExpandTransition.vue'
import PopupStandart from 'src/components/popups/PopupStandart.vue'
import LoanPaymentForm from 'src/components/forms/LoanPaymentForm.vue'
import PopupPaymentList from 'src/components/popups/PopupPaymentList.vue'
import { computed, reactive, ref, toRef } from 'vue'
import { date } from 'quasar'
import { useUtils } from 'src/stores/modules/utils'

import { isoDateToYYYYMMDD, isoDateToDate, monthDiff } from 'src/utils/paymentListFunctions'

import { LoanName } from 'src/types/loan/LoanNames'

const { loan } = defineProps<{loan: Loan}>()

const payerPhone: string = toRef(useUtils(), 'memberPhone')

const visiblePaymentDetails = ref<boolean>(false)
const visiblePaymentPopup = ref<boolean>(false)
const visiblePaymentListPopup = ref<boolean>(false)

const paymentAmount = computed<number>(() => loan.paymentDebtMain + loan.paymentDebtPercent + loan.paymentMain + loan.paymentPercent)

const normalizedGuarantorNames = computed<string[]>(() => 
  loan.__guarantors__.map(g => g.displayName.toLowerCase().split(' ').map(n => `${n[0].toUpperCase()}${n.slice(1)}`).join(' ')))
  

const delayPaymentDate = computed<number>(() => date.getDateDiff(new Date(), loan.paymentDate, 'days'))

const paymentDelayKind = computed<string>(() => {
  if (delayPaymentDate.value > 0) {
    return 'negative'
  } else if (delayPaymentDate.value < 0) {
    return 'near'
  } else if (delayPaymentDate.value === 0) {
      return 'zero'
  } else {
    return 'far'
  }
})

const paymentDelayMessage = computed<{ message: string, color: string}>(() => {
  switch (paymentDelayKind.value) {
    case 'zero':
      return {
        message: 'Внимание! Сегодня — последний день оплаты займа!',
        color: 'warning'
        }
    case 'near':
      return {
        message: `Внимание! Осталось ${Math.abs(delayPaymentDate.value)} дн. до даты платежа`,
        color: 'warning'
        }
    case 'negative':
      return {
        message: `Внимание! Просрочка платежа на ${Math.abs(delayPaymentDate.value)} дн.`,
        color: 'red'
        }
    default:
      return {
        message: `Осталось ${Math.abs(delayPaymentDate.value)} дн.`,
        color: 'white'
        }
  }
})

const loanCalcInfo = reactive({
  sum: String(loan.remains),
  rate: loan.interestRate,
  period1: loan.duration - monthDiff(isoDateToDate(loan.createdAt), isoDateToDate(loan.paymentDate)), // *********************************************** ВОТ ЭТА ХРЕНЬ
  // period: this.loan.duration - monthDiff(isoDateToDate(this.loan.createdAt), isoDateToDate(this.loan.last_fact_payment_date)),
  period: loan.duration,
  paymentPercent: loan.paymentPercent,
  dateOfLoan: isoDateToYYYYMMDD(loan.dateOfLoanCurrent), // *
  gracePeriod: loan.graceId !== null, // *
  dateStartLoan: isoDateToYYYYMMDD(loan.createdAt),
  endDateGracePeriod: isoDateToYYYYMMDD(loan.graceEndDate),
  lastPercent: loan.lastPercent, // тут не нужен, но тогда в пропсах надо дефолтный поставить 0
  // lastDateOfPayment: '2036-08-12',
  lastDateOfPayment: isoDateToYYYYMMDD(loan.expirationDate), // тут нужен если он есть в скадекс
  graceRate: loan.graceRate
})
</script>

<template>
  <q-card class="loan-card q-pa-md col-8 col-lg-8 col-md-10 col-sm-10 col-xs-12 text-white">
    <q-card-section v-show="delayPaymentDate > -4" class="q-pa-xs">
      <p
        class="attention q-mb-none text-weight-bold"
        :class="`text-${paymentDelayMessage.color}`"
      >{{ paymentDelayMessage.message }}</p>
    </q-card-section>
    <q-card-section class="loan-card__main-info q-pa-xs ">
      <div>
        <p class="amount text-weight-bolder q-mb-sm">{{ $filters.formatMoney(loan.amount) }}</p>
        <p class="name text-weight-bold q-mb-sm">{{ LoanName[loan.description] }} </p>
      </div>
      <div class="column items-center">
        <p class="rate text-weight-bolder q-mb-none">{{ loan.interestRate }}% </p>
        <p class="rate-text text-weight-bold">годовых</p>
      </div>
    </q-card-section>
    <q-card-section class="loan-card__additional-info text-weight-bold q-px-xs q-pb-none q-pt-xs">
      <p class="q-mb-none">№ договора: {{ loan.contractNumber }}</p>
      <p class="q-mb-none">дата открытия: {{ $filters.dateFormat(loan.createdAt) }}</p>
      <p class="q-mb-none">дата окончания: {{ $filters.dateFormat(loan.expirationDate) }}</p>
      <p class="q-mb-none">остаток: {{ $filters.formatMoney(loan.remains) }}</p>
    </q-card-section>
    <q-card-section
      class="loan-card__guarantors q-px-xs q-pb-xs q-pt-none"
      v-if="loan.__guarantors__.length"
      >
      <div class="q-mb-xs row main">
        <span class="text-weight-bold q-mr-sm">{{normalizedGuarantorNames.length > 1 ? 'поручители:' : 'поручитель:'}}</span>
        <span
          v-for='(guarantor, index) in normalizedGuarantorNames' :key="index"
          class="guarantor-name q-px-sm row items-center "
        >
            <q-icon name="o_account_circle" />
            <span class="q-ml-xs">{{ guarantor }}</span>
          </span>
        </div>
    </q-card-section>
    <q-card-section class="q-pa-xs">
      <p class="text-h6 text-weight-bold text-center q-mb-xs">следующий платеж:</p>
      <p class="row justify-around text-weight-bolder text-h6 q-mb-none">
        <span class="q-px-sm">{{ $filters.dateFormat(loan.paymentDate) }}</span>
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
            <p>{{ $filters.formatMoney(loan.paymentMain) }}</p>
            <template v-if="loan.paymentDebtMain > 0">
              <p>основной долг (задолженность):</p>
              <p>{{ $filters.formatMoney(loan.paymentDebtMain)}}</p>
            </template>
          </div>
          <div class="payment-details__col q-px-sm">
            <p>компенсация:</p>
            <p>{{ $filters.formatMoney(loan.paymentPercent) }}</p>
            <template v-if="loan.paymentDebtPercent > 0">
              <p>компенсация (задолженность):</p>
              <p>{{ $filters.formatMoney(loan.paymentDebtPercent)}}</p>
            </template>
          </div>
        </div>
      </expand-transition>
    </q-card-section>
    <q-separator
      color="white"
      style="opacity: .2"
    />
    <q-card-section class="controls text-weight-bold text-h6 q-pb-none q-pt-md ">
      <q-btn
        outline
        color="white"
        label="график платежей"
        @click="visiblePaymentListPopup = true"
      />
      <q-btn
        outline
        color="white"
        label="оплата займа"
        @click="visiblePaymentPopup = true"
      />
    </q-card-section>
    <popup-standart
      v-model="visiblePaymentPopup"
      :header-text="'Оплата займа'"
    >
      <loan-payment-form
        :loanId="`${loan.__member__.id}-${date.formatDate(loan.createdAt, 'DDMMYYYY')}`"
        :payerName="loan.__member__.displayName"
        :paymentAmount="Number(paymentAmount).toFixed(2)"
        :payerPhone="payerPhone"
      />
    </popup-standart>
    <q-dialog
      v-model="visiblePaymentListPopup"
    >
      <popup-payment-list 
        :loanCalcInfo="loanCalcInfo"
      />
    </q-dialog>
  </q-card>
</template>

<style lang="sass" scoped>
.loan-card
  border-radius: 5px
  background: linear-gradient(135deg, #283048, #859398)
  transition: all .3s ease
  &:hover
    transform: scale(1.01)
  .guarantor-name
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
  .attention
    font-size: 1.5rem
    @media screen and (max-width: 650px)
      font-size: 1.3rem
      text-align: center
    @media screen and (max-width: 480px)
      font-size: 1.1rem
    @media screen and (max-width: 420px)
      font-size: 1rem
    @media screen and (max-width: 380px)
      font-size: .9rem
    @media screen and (max-width: 350px)
      font-size: .8rem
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
  &__guarantors
    .main
      font-size: 1.25rem
      @media screen and (max-width: 400px)
        font-size: 1rem
  .controls
    display: flex
    flex-direction: row
    justify-content: space-around
    @media screen and (max-width: 420px)
      flex-direction: column
      button
        margin-bottom: .5rem
</style>