<script setup lang="ts">
import { reactive, ref, computed, watch } from 'vue'

const props = defineProps({
  loanRates: Array,
  fullSum: Number
})

const emits = defineEmits(['setLoanCalcInfo'])

const loanSum = reactive({
        min: 10000,
        max: 8000000,
        mainValue: 10000,
        focus: false
      })
const loanPeriod = reactive({
        min: 1,
        max: 180,
        mainValue: 12,
        focus: false
      })

const loanOnlyRates = computed(() => {
  return props.loanRates.map(item => {
    return {
      ...item,
      value: item.rate,
      label: `${item.rate} %`
    }
  })
})
const graceRate = computed(() => {
      return props.loanRates.find(item => item.rate === loanOnlyRates.value)
    })

const overpayment = computed(() => {
      if (props.fullSum !== 0) return +(props.fullSum - loanSum.mainValue).toFixed(2)
      return 0
    })

let today = new Date()
const dd = String(today.getDate())
const mm = String(today.getMonth() + 1)
const yyyy = today.getFullYear()
today = '' + yyyy + '-' + (mm <= 9 ? '0' + mm : mm) + '-' + (dd <= 9 ? '0' + dd : dd)

const loanDate = ref(today)
const loanRate =  ref('')
const graceRateEnable = ref(false)
const visibleTable = ref(false)

const loanCalcInfo = computed(() => {
  return {
    sum: String(loanSum.mainValue),
    rate: loanRate.value.rate,
    period: loanPeriod.mainValue,
    dateOfLoan: loanDate.value,
    gracePeriod: graceRateEnable.value,
    dateStartLoan: loanDate.value,
    endDateGracePeriod: '',
    lastPercent: '', // тут не нужен, но тогда в пропсах надо дефолтный поставить 0
    // lastDateOfPayment: '2036-08-12',
    lastDateOfPayment: '', // тут нужен если он есть в скадекс
    graceRate: loanRate.value.graceRate
  }
})
watch(loanCalcInfo,(newVal)=> {
  emits('setLoanCalcInfo', newVal)
})

const setLoanSum = (value) => {
      if (value > loanSum.max) value = loanSum.max
      if (value < loanSum.min) value = loanSum.min
      if(!isNaN(value)) {
        loanSum.mainValue = +value
      }
    }
const setLoanPeriod = (value) => {
      if (value > loanPeriod.max) value = loanPeriod.max
      if (value < loanPeriod.min) value = loanPeriod.min
      if(!isNaN(value)) {
        loanPeriod.mainValue = +value
      }
    }
const setLoanDate = (value) => {
      loanDate.value = value
    }

loanRate.value = loanOnlyRates.value[0]

</script>

<template>
  <div class="form-calc-loan">
    <div class="form-calc-loan__row">
      <div class="form-calc-loan__sum">
        <div class="text-primary input-label">Сумма займа</div>
        <q-input
          :modelValue="loanSum.focus ? loanSum.mainValue : $filters.formatMoneyWithOutPeny(loanSum.mainValue)"
          @update:modelValue="setLoanSum"
          @focus="loanSum.focus = true"
          @blur="loanSum.focus = false"
          color="primary"
          class="sum-input"
          borderless
          maxlength="7"
          input-style="text-align: center"
        />
        <q-slider
          color="primary"
          v-model="loanSum.mainValue"
          :min="loanSum.min"
          :max="loanSum.max"
        />
        <div class="slider-label text-primary">
          <div>{{`от ${$filters.formatMoneyWithOutPeny(loanSum.min)}`}}</div>
          <div>{{`до ${$filters.formatMoneyWithOutPeny(loanSum.max)}`}}</div>
        </div>
      </div>
      <div class="form-calc-loan__period">
        <div class="text-primary input-label">Срок займа</div>
        <q-input
          :modelValue="loanPeriod.focus ? loanPeriod.mainValue : $filters.monthToString(loanPeriod.mainValue)"
          @update:modelValue="setLoanPeriod"
          @focus="loanPeriod.focus = true"
          @blur="loanPeriod.focus = false"
          borderless
          color="primary"
          class="period-input"
          input-style="text-align: center"
          maxlength="3"
        />
        <q-slider
          color="primary"
          v-model="loanPeriod.mainValue"
          :min="loanPeriod.min"
          :max="loanPeriod.max"
        />
        <div class="slider-label text-primary">
          <div>{{`от ${loanPeriod.min} месяца`}}</div>
          <div>{{`до ${loanPeriod.max/12} лет`}}</div>
        </div>
      </div>
    </div>
    <div class="form-calc-loan__row">
      <div class="form-calc-loan__rate">
        <div class="text-primary input-label">Процентная ставка</div>
        <q-select
          v-model="loanRate"
          :options="loanOnlyRates"
          options-cover
          class="rate-input"
          color="primary"
        />
      </div>
      <div class="form-calc-loan__loan-date">
        <div class="text-primary input-label">Дата выдачи займа</div>
        <q-input
          v-model="loanDate"
          @input="setLoanDate"
          input-style="text-align: center"
          color="primary"
          type="date"
          class="date-input"
        />
      </div>
    </div>
    <transition
      appear
      enter-active-class="animated fadeInDown"
      leave-active-class="animated fadeOutUp"
    >
    <div
      class="form-calc-loan__row"
      v-if="loanRate?.graceRate"
    >
      <div class="form-calc-loan__grace-rate">
        <div class="text-primary input-label" :class="{ 'text-grey': !graceRateEnable }">Льготная ставка на первые 3 месяца</div>
        <div class="grace-area">
          <div class="grace-area__value" :class="{ 'text-grey': !graceRateEnable }">{{`${loanRate.graceRate} %`}}</div>
          <q-checkbox
            v-model="graceRateEnable"
            color="primary"
          />
         </div>
      </div>
    </div>
    </transition>
    <div class="form-calc-loan__row">
      <div class="form-calc-loan__finish-sum">
        <div class="text-primary result-label">Всего выплат</div>
        <div class="result-label__value">{{ $filters.formatMoney(fullSum) }}</div>
      </div>
      <div class="form-calc-loan__overpayment">
        <div class="text-primary result-label">Переплата</div>
        <div class="result-label__value">{{ $filters.formatMoney(overpayment) }}</div>
      </div>
    </div>
  </div>
</template>

<style lang="sass" scoped>
.form-calc-loan
  display: flex
  flex-direction: column
  &__row
    display: flex
    flex-direction: row
    flex-wrap: wrap
    width: 100%
    margin-bottom: 3em
  &__sum
    display: flex
    flex-direction: column
    align-items: center
    width: 50%
    @media screen and (max-width: 690px)
      width: 100%
      flex-wrap: wrap
    @media screen and (max-width: 405px)
      margin-bottom: 1em
    padding: 0 2em
    .sum-input
      width: 50%
      @media screen and (max-width: 1035px)
        width: 60%
      @media screen and (max-width: 890px)
        width: 70%
      font-size: 2em
      @media screen and (max-width: 800px)
        font-size: 1.7em
  &__period
    display: flex
    flex-direction: column
    align-items: center
    width: 50%
    @media screen and (max-width: 690px)
      width: 100%
      flex-wrap: wrap
    padding: 0 2em
    .period-input
      width: 50%
      @media screen and (max-width: 1035px)
        width: 60%
      @media screen and (max-width: 890px)
        width: 70%
      font-size: 2em
      @media screen and (max-width: 800px)
        font-size: 1.7em
  &__rate
    display: flex
    flex-direction: column
    align-items: center
    width: 50%
    @media screen and (max-width: 690px)
      width: 100%
      margin-bottom: 2em
    padding: 0 1em
    .rate-input
      width: 50%
      @media screen and (max-width: 500px)
        width: 80%
      font-size: 2em
      @media screen and (max-width: 800px)
        font-size: 1.7em
  &__loan-date
    display: flex
    flex-direction: column
    align-items: center
    width: 50%
    @media screen and (max-width: 690px)
      width: 100%
    padding: 0 1em
    .date-input
      width: 50%
      @media screen and (max-width: 500px)
        width: 80%
      font-size: 2em
      display: flex
      justify-content: center
      @media screen and (max-width: 800px)
        font-size: 1.7em
  &__grace-rate
    margin: 0 auto
    .grace-area
      display: flex
      flex-direction: row
      align-items: center
      justify-content: center
      &__value
        font-size: 2em
        @media screen and (max-width: 800px)
          font-size: 1.7em
        padding-right: .5em
  &__finish-sum
    display: flex
    flex-direction: column
    align-items: center
    width: 50%
    @media screen and (max-width: 690px)
      width: 100%
      margin-bottom: 2em
    padding: 0 1em
  &__overpayment
    display: flex
    flex-direction: column
    align-items: center
    width: 50%
    @media screen and (max-width: 690px)
      width: 100%
    padding: 0 1em
</style>