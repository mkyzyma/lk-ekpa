<script setup lang="ts">
import { computed, onMounted, reactive, watch } from 'vue'
const props = defineProps({
  sum: Number
})

const emits = defineEmits(['setDepositSum'])

const depositSum = reactive({
  min: 100,
  max: 10000000,
  mainValue: 10000,
  focus: false
})

const fullSum = computed(() => depositSum.mainValue)

const setDepositSum = (value) => {
      if (value > depositSum.max) value = depositSum.max
      if (value < depositSum.min) value = depositSum.min
      if(!isNaN(value)) {
        depositSum.mainValue = +value
      }
    }


watch(fullSum, (val) => {
  emits('setDepositSum', val)
})

onMounted(() => {
  depositSum.mainValue = props.sum
})
</script>

<template>
  <div class="form-calc-deposit">
    <div class="form-calc-deposit__row">
      <div class="form-calc-deposit__sum">
        <div class="text-primary input-label">Сумма вклада</div>
        <q-input
          :modelValue="depositSum.focus ? depositSum.mainValue : $filters.formatMoneyWithOutPeny(depositSum.mainValue)"
          @update:modelValue="setDepositSum"
          @focus="depositSum.focus = true"
          @blur="depositSum.focus = false"
          color="primary"
          class="sum-input"
          borderless
          maxlength="8"
          input-style="text-align: center"
        />
        <q-slider
          color="primary"
          v-model="depositSum.mainValue"
          :min="depositSum.min"
          :max="depositSum.max"
        />
        <div class="slider-label text-primary">
          <div>{{`от ${$filters.formatMoneyWithOutPeny(depositSum.min)}`}}</div>
          <div>{{`до ${$filters.formatMoneyWithOutPeny(depositSum.max)}`}}</div>
        </div>
      </div>
    </div>
  </div>
</template>

<style lang="sass" scoped>
.form-calc-deposit
  display: flex
  flex-direction: column
  &__row
    display: flex
    flex-direction: row
    justify-content: center
    width: 100%
    margin-bottom: 3em
  &__sum
    display: flex
    flex-direction: column
    align-items: center
    width: 50%
    @media screen and (max-width: 1200px)
      width: 60%
    @media screen and (max-width: 1000px)
      width: 70%
    @media screen and (max-width: 769px)
      width: 80%
    @media screen and (max-width: 650px)
      width: 90%
    .sum-input
      width: 50%
      font-size: 2em
      @media screen and (max-width: 1035px)
        width: 60%
      @media screen and (max-width: 890px)
        width: 70%
      @media screen and (max-width: 800px)
        font-size: 1.7em
</style>