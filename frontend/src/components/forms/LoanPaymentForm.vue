<script setup lang="ts">
import { useLoanStore } from 'src/stores/modules/loan'
import { useMemberInit } from 'src/composables/useMemberInit'
import { ref } from 'vue'

const { member } = useMemberInit()

console.log({member: member.value})

const unavailable = false //member.value.id != 42378

interface Props {
  loanId: string,
  payerName: string,
  paymentAmount: number,
  payerPhone: string
}

const {
  loanId,
  payerName,
  paymentAmount,
  payerPhone
} = defineProps<Props>()

const { onlinePayment } = useLoanStore()

const paymentAmountValue = ref<number>(paymentAmount)
const paymentAmountRef = ref<HTMLElement>()


const paymentAmountRules = [val => (val && val > 0) || 'Сумма должна быть больше нуля']

const payment = async () => {
  if (!paymentAmountRef.value.hasError) {
    const description = `Номер книжки пайщика: ${loanId} , Ф.И.О: ${payerName} , Телефон/E-mail: ${payerPhone}`
    const paymentPayload = {
      description,
      amount: paymentAmountValue.value
    }
    const paymentURL = await onlinePayment(paymentPayload)
    
    window.location.href = paymentURL
  }
}

const setPaymentAmount = (value) => {
  paymentAmountValue.value = Number(value).toFixed(2)
}

</script>

<template>
  <div v-if="unavailable" style="text-align: center">
    <div class="text-h4 text-primary" style="margin-bottom: 50px">
      Проводятся технические работы. <br />
    </div>
    <div class="text-h5 text-secondary">
      Для оплаты займа пройдите по
      <a href="https://new.ekpa.ru/card.html">ссылке</a>
    </div>
  </div>
  <q-form v-else @submit.prevent="payment" class="column payment-form"> 
    <label for="loanId" class="payment-form__label text-secondary text-caption">Идентификатор займа (№ книжки + дата выдачи займа)</label>
    <input type="text"
      class="payment-form__input"
      :value="loanId"
      name="loanId"
      readonly
    >
    <q-separator color="secondary" style="opacity: .3"/>
    <label for="payerName" class="payment-form__label q-pt-sm text-secondary text-caption">Плательщик</label>
    <input type="text"
      class="payment-form__input"
      :value="payerName"
      name="payerName"
      readonly
    >
    <q-separator color="secondary" style="opacity: .3"/>
    <label for="payerPhone" class="payment-form__label q-pt-sm text-secondary text-caption">Телефон плательщика</label>
    <input type="text"
      class="payment-form__input"
      :value="payerPhone"
      name="payerPhone"
      readonly
      mask="+# (###) ###-####"
    >
    <q-separator color="secondary" style="opacity: .3"/>
    <q-input
      :modelValue="paymentAmountValue"
      @update:modelValue="setPaymentAmount"
      label="Сумма платежа"
      color="primary"
      type="number"
      style="font-size: 1rem"
      lazy-rules
      :rules="paymentAmountRules"
      ref="paymentAmountRef"
      step="any"
    />
    <!--q-banner rounded dense class="q-pa-none q-mt-xs q-mb-sm q-pa-sm payment-form__banner">
      <b> Внимание</b>
      <br>
     <div class="">Информация о состоянии займа обновится в течение 24 часов после оплаты</div>
    </q-banner-->
    <q-btn
      type="submit"
      outline
      color="primary"
    >
      Оплатить
    </q-btn>
  </q-form>
</template>

<style lang="sass">
.payment-form
  &__input
    border-style: none
    padding: 0
    font-size: 1rem
    &:focus
      outline: none
  &__label
    opacity: .8
  &__banner
    background: #daf8e1
    border: 2px solid #9cedaf
</style>
