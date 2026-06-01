<script setup lang="ts">
import { onMounted, reactive, ref, toRef } from 'vue'
import { getWeekDay, plusMounth, minusMounth, plusDay, dateFormat, stringToDate, getLastDayOfMonth, getDifDay, plusMounthGrace } from 'src/utils/loanCalc'
import { formatMoneyWithSpace } from 'src/utils/utilsOther'
import { useUtils } from 'src/stores/modules/utils'

const isMobile = toRef(useUtils(),'isMobile')

const leapYears = ['2012', '2016', '2020', '2024', '2028', '2032', '2036', '2040', '2044', '2048', '2052', '2056', '2060', '2064', '2068', '2072', '2076', '2080']
let today = new Date()
const dd = String(today.getDate())
const mm = String(today.getMonth() + 1)
const yyyy = today.getFullYear()
today = '' + yyyy + '-' + (mm <= 9 ? '0' + mm : mm) + '-' + (dd <= 9 ? '0' + dd : dd)


const columns = ref([
        {
          name: 'nextDateOfPayment',
          label: 'Дата платежа',
          align: 'center',
          field: 'nextDateOfPayment'
        },
        {
          name: 'remainSum',
          label: 'Долг',
          align: 'center',
          field: 'remainSum'
        },
        {
          name: 'dif',
          label: 'Основной долг',
          align: 'center',
          field: 'dif'
        },
        {
          name: 'persent',
          label: 'Проценты',
          align: 'center',
          field: 'persent'
        },
        {
          name: 'persentAndDif',
          label: 'Всего',
          align: 'center',
          field: 'persentAndDif'
        }
      ])
const pagination = reactive({
        page: 1,
        rowsPerPage: 0 // 0 means all rows
      })
const paymentList = ref([])
const fullSum = ref(0)
const visibleFullSum = ref(false)




const props = defineProps({
  loanCalcInfo: Object
})

const newResult = (loanCalcInfo) => {
  fullSum.value = 0
  paymentList.value = []
  const period = +loanCalcInfo.period
  let counter = 0
  let dateOfPayment = new Date(loanCalcInfo.dateOfLoan)
  let dateFinish = ''
  if (loanCalcInfo.lastDateOfPayment !== '') {
    dateFinish = new Date(loanCalcInfo.lastDateOfPayment)
  }
  let tmpDateOfPayment // временное хранилизе для даты1
  let tmpRemainSum
  const mainDebt = +(loanCalcInfo.sum / loanCalcInfo.period)
  const remainSum = +(loanCalcInfo.sum).replace(',', '.')
  let finishGracePeriod
  if (loanCalcInfo.endDateGracePeriod !== '') {
    finishGracePeriod = new Date(loanCalcInfo.endDateGracePeriod)
  } else {
    finishGracePeriod = plusMounthGrace(plusMounthGrace(plusMounthGrace(new Date(loanCalcInfo.dateOfLoan))))
  }
  const graceRate = loanCalcInfo.graceRate
  for (let i = 0; i < period; i++) {
    const paymentObj = {}
    let calcGraceDays = false
    let rate = +loanCalcInfo.rate
    let graceDays
    let simpleDays
    let graceDaysNotLeap
    let graceDaysLeap
    let notGraceDaysNotLeap
    let notGraceDaysLeap
      if (counter === 0) {
          paymentObj.remainSum = formatMoneyWithSpace(remainSum.toFixed(2))
          tmpRemainSum = remainSum.toFixed(2)
          paymentObj.dateOfPayment = dateFormat(dateOfPayment)
        } else {
          paymentObj.dateOfPayment = dateFormat(tmpDateOfPayment)
          dateOfPayment = tmpDateOfPayment // запись в дату1 предыдущую дату2
          paymentObj.remainSum = formatMoneyWithSpace(tmpRemainSum.toFixed(2))
        }
        let nextDateOfPayment = plusMounth(dateOfPayment)
        // проверка на понедельник
        if (getWeekDay(nextDateOfPayment) === 'ВС') {
          nextDateOfPayment = plusDay(nextDateOfPayment)
        }
        // проверка на февраль
        if (dateOfPayment.getMonth() + 1 === 1) {
          if ([29, 30, 31].indexOf(dateOfPayment.getDate()) !== -1) {
            nextDateOfPayment = minusMounth(nextDateOfPayment)
            const lastDayOfMounth = getLastDayOfMonth(nextDateOfPayment.getFullYear(), nextDateOfPayment.getMonth())
            const febDate = new Date(nextDateOfPayment.setDate(lastDayOfMounth))
            nextDateOfPayment = febDate
            if (getWeekDay(nextDateOfPayment) === 'ВС') {
              nextDateOfPayment = plusDay(nextDateOfPayment)
            }
          }
        }
        tmpDateOfPayment = nextDateOfPayment
        if (counter === period - 1) {
          if (dateFinish !== '') {
            nextDateOfPayment = dateFinish
          }
        }
        paymentObj.nextDateOfPayment = dateFormat(nextDateOfPayment) + 'г'
        const prevDate = new Date(stringToDate(paymentObj.dateOfPayment))
        const nextDate = new Date(stringToDate(dateFormat(nextDateOfPayment)))
        const difDays = getDifDay(nextDate, prevDate)
        paymentObj.differentPaymentDate = difDays
        paymentObj.dif = formatMoneyWithSpace(+mainDebt.toFixed(2))
        let persent
        if (leapYears.indexOf(dateOfPayment.getFullYear().toString()) === -1 && leapYears.indexOf(nextDateOfPayment.getFullYear().toString()) !== -1) {
          // *********стык невисокос и високос***********
          // console.log('стык невисокос и високос ' + dateFormat(dateOfPayment) + ' - ' + dateFormat(nextDateOfPayment))
          const lastDayOfMounth = new Date(dateOfPayment.getFullYear(), dateOfPayment.getMonth(), 31) // 31 декабря текущего года
          const notLeapDays = getDifDay(lastDayOfMounth, dateOfPayment)
          // console.log('разница дней: ' + getDifDay(nextDateOfPayment, dateOfPayment))
          // console.log('qty not leap days: ' + notLeapDays)
          const leapDays = getDifDay(nextDateOfPayment, lastDayOfMounth) - 1 // *************************тут непонятки
          // console.log('qty leap days: ' + leapDays)
          // console.log(getDifDay(nextDateOfPayment, finishGracePeriod))
          if (loanCalcInfo.gracePeriod && (nextDateOfPayment <= finishGracePeriod)) {
            rate = graceRate
            paymentObj.rate = rate + '%'
          } else if (loanCalcInfo.gracePeriod && getDifDay(nextDateOfPayment, finishGracePeriod) <= 31) {
            paymentObj.rate = rate + '%'
            // console.log('конец льготного периода ' + dateFormat(finishGracePeriod))
            if (leapYears.indexOf(finishGracePeriod.getFullYear().toString()) !== -1) { // проверка на то конец льгты високосный
              graceDaysNotLeap = getDifDay(lastDayOfMounth, dateOfPayment)
              // console.log(graceDaysNotLeap)
              graceDaysLeap = getDifDay(finishGracePeriod, lastDayOfMounth) - 1
              // console.log(graceDaysLeap)
              notGraceDaysLeap = getDifDay(nextDateOfPayment, finishGracePeriod)
              // console.log(notGraceDaysLeap)
              notGraceDaysNotLeap = 0
              // console.log(notGraceDaysNotLeap)
            } else {
              graceDaysLeap = 0
              // console.log(graceDaysLeap)
              graceDaysNotLeap = getDifDay(finishGracePeriod, dateOfPayment)
              // console.log(graceDaysNotLeap)
              notGraceDaysLeap = getDifDay(nextDateOfPayment, lastDayOfMounth) - 1
              // console.log(notGraceDaysLeap)
              notGraceDaysNotLeap = getDifDay(lastDayOfMounth, finishGracePeriod)
              // console.log(notGraceDaysNotLeap)
            }
            // simpleDays = getDifDay(finishGracePeriod, nextDateOfPayment)
            calcGraceDays = true
          } else {
            paymentObj.rate = rate + '%'
          }
          const someDaysNotLeap = 36500
          const someDaysLeap = 36600
          if (calcGraceDays) {
            const sumGraceDaysNotLeap = +((tmpRemainSum * graceDaysNotLeap * graceRate) / someDaysNotLeap)
            const sumGraceDaysLeap = +((tmpRemainSum * graceDaysLeap * graceRate) / someDaysLeap)
            const sumNotGraceDaysLeap = +((tmpRemainSum * notGraceDaysLeap * rate) / someDaysLeap)
            const sumNotGraceDaysNotLeap = +((tmpRemainSum * notGraceDaysNotLeap * rate) / someDaysNotLeap)
            persent = sumGraceDaysNotLeap + sumGraceDaysLeap + sumNotGraceDaysLeap + sumNotGraceDaysNotLeap
          } else {
            const sumNotLeapDays = +((tmpRemainSum * notLeapDays * rate) / someDaysNotLeap)
            const sumLeapDays = +((tmpRemainSum * leapDays * rate) / someDaysLeap)
            persent = +(sumNotLeapDays + sumLeapDays)
          } // ***********
        } else if (leapYears.indexOf(dateOfPayment.getFullYear().toString()) !== -1 && leapYears.indexOf(nextDateOfPayment.getFullYear().toString()) !== -1) { // оба месяца относятся к високосному году
          // console.log(' високос ' + dateFormat(dateOfPayment) + ' - ' + dateFormat(nextDateOfPayment))
          if (loanCalcInfo.gracePeriod && (nextDateOfPayment <= finishGracePeriod)) {
            rate = graceRate
            paymentObj.rate = rate + '%'
          } else if (loanCalcInfo.gracePeriod && getDifDay(nextDateOfPayment, finishGracePeriod) <= 31) { // может с 31 что то не то *****
            paymentObj.rate = rate + '%'
            // graceDays = getDifDay(dateOfPayment, finishGracePeriod)
            // simpleDays = getDifDay(finishGracePeriod, nextDateOfPayment)
            calcGraceDays = true
          } else {
            paymentObj.rate = rate + '%'
          }
          const someDays = 36600
          if (calcGraceDays) {
            const graceSum = +((tmpRemainSum * graceDays * graceRate) / someDays)
            const simpleSum = +((tmpRemainSum * simpleDays * rate) / someDays)
            persent = graceSum + simpleSum
          } else {
            persent = +((tmpRemainSum * difDays * rate) / someDays)
          }
        } else if (leapYears.indexOf(dateOfPayment.getFullYear().toString()) !== -1 && leapYears.indexOf(nextDateOfPayment.getFullYear().toString()) === -1) {
          // ********* стык високос и невисокос *******
          // console.log('стык високос и невисокос ' + dateFormat(dateOfPayment) + ' - ' + dateFormat(nextDateOfPayment))
          const lastDayOfMounth = new Date(dateOfPayment.getFullYear(), dateOfPayment.getMonth(), 31) // 31 декабря текущего года
          const notLeapDays = getDifDay(lastDayOfMounth, dateOfPayment)
          // console.log('разница дней: ' + getDifDay(nextDateOfPayment, dateOfPayment))
          // console.log('qty not leap days: ' + notLeapDays)
          const leapDays = getDifDay(nextDateOfPayment, lastDayOfMounth) - 1 // *************************тут непонятки
          // console.log('qty leap days: ' + leapDays)
          // console.log(getDifDay(nextDateOfPayment, finishGracePeriod))
          if (loanCalcInfo.gracePeriod && (nextDateOfPayment <= finishGracePeriod)) {
            rate = graceRate
            paymentObj.rate = rate + '%'
          } else if (loanCalcInfo.gracePeriod && getDifDay(nextDateOfPayment, finishGracePeriod) <= 31) {
            paymentObj.rate = rate + '%'
            // console.log('конец льготного периода ' + dateFormat(finishGracePeriod))
            if (leapYears.indexOf(finishGracePeriod.getFullYear().toString()) !== -1) { // проверка на то конец льгты високосный
              graceDaysNotLeap = getDifDay(lastDayOfMounth, dateOfPayment)
              // console.log(graceDaysNotLeap)
              graceDaysLeap = getDifDay(finishGracePeriod, lastDayOfMounth) - 1
              // console.log(graceDaysLeap)
              notGraceDaysLeap = getDifDay(nextDateOfPayment, finishGracePeriod)
              // console.log(notGraceDaysLeap)
              notGraceDaysNotLeap = 0
              // console.log(notGraceDaysNotLeap)
            } else {
              graceDaysLeap = 0
              // console.log(graceDaysLeap)
              graceDaysNotLeap = getDifDay(finishGracePeriod, dateOfPayment)
              // console.log(graceDaysNotLeap)
              notGraceDaysLeap = getDifDay(nextDateOfPayment, lastDayOfMounth) - 1
              // console.log(notGraceDaysLeap)
              notGraceDaysNotLeap = getDifDay(lastDayOfMounth, finishGracePeriod)
              // console.log(notGraceDaysNotLeap)
            }
            // simpleDays = getDifDay(finishGracePeriod, nextDateOfPayment)
            calcGraceDays = true
          } else {
            paymentObj.rate = rate + '%'
          }
          // тут я просто поменял значения переменных местами, в этом блоке
          const someDaysLeap = 36500
          const someDaysNotLeap = 36600
          if (calcGraceDays) {
            const sumGraceDaysNotLeap = +((tmpRemainSum * graceDaysNotLeap * graceRate) / someDaysNotLeap)
            const sumGraceDaysLeap = +((tmpRemainSum * graceDaysLeap * graceRate) / someDaysLeap)
            const sumNotGraceDaysLeap = +((tmpRemainSum * notGraceDaysLeap * rate) / someDaysLeap)
            const sumNotGraceDaysNotLeap = +((tmpRemainSum * notGraceDaysNotLeap * rate) / someDaysNotLeap)
            persent = sumGraceDaysNotLeap + sumGraceDaysLeap + sumNotGraceDaysLeap + sumNotGraceDaysNotLeap
          } else {
            const sumNotLeapDays = +((tmpRemainSum * notLeapDays * rate) / someDaysNotLeap)
            const sumLeapDays = +((tmpRemainSum * leapDays * rate) / someDaysLeap)
            persent = +(sumNotLeapDays + sumLeapDays)
          } // ***********
        } else { // *****************
          // console.log(' обычный месяц')
          if (loanCalcInfo.gracePeriod && (nextDateOfPayment <= finishGracePeriod)) {
            rate = graceRate
            paymentObj.rate = rate + '%'
          } else if (loanCalcInfo.gracePeriod && getDifDay(nextDateOfPayment, finishGracePeriod) <= 31) { // может с 31 что то не то *****
            paymentObj.rate = rate + '%'
            graceDays = getDifDay(dateOfPayment, finishGracePeriod)
            simpleDays = getDifDay(finishGracePeriod, nextDateOfPayment)
            calcGraceDays = true
          } else {
            paymentObj.rate = rate + '%'
          }
          const someDays = 36500
          if (calcGraceDays) {
            const graceSum = +((tmpRemainSum * graceDays * graceRate) / someDays)
            const simpleSum = +((tmpRemainSum * simpleDays * rate) / someDays)
            persent = graceSum + simpleSum
          } else {
            persent = +((tmpRemainSum * difDays * rate) / someDays)
          }
        }
        if (counter === 0 && loanCalcInfo.paymentPercent) {
          persent = +loanCalcInfo.paymentPercent
        }
        paymentObj.persent = formatMoneyWithSpace(persent.toFixed(2))
        const persentAndDif = +(persent + mainDebt)
        paymentObj.persentAndDif = formatMoneyWithSpace(persentAndDif.toFixed(2))
        tmpRemainSum = tmpRemainSum - mainDebt
        // console.log('-------------------')
        paymentList.value.push(paymentObj)
        fullSum.value += +persentAndDif
        counter += 1
      }
      fullSum.value = +fullSum.value.toFixed(2)
    }

onMounted(() => {
  newResult(props.loanCalcInfo)
})
</script>

<template>
<q-card class="payment-list-popup" style="overflow: hidden">
  <q-card-section class="row items-center q-py-sm" >
    <div class="payment-list-popup__title text-grey-9">График платежей</div>
    <q-space />
    <q-btn flat dense color="grey-9" icon="close" v-close-popup />
  </q-card-section>
  <q-card-section class="scroll-area  q-px-md q-pt-none">
    <q-table
      v-if="!isMobile"
      class="my-sticky-header-table"
      :rows="paymentList"
      :columns="columns"
      flat
      dense
      bordered
      :pagination="pagination"
      hide-bottom
    >
      <template v-slot:header="props">
        <q-tr :props="props">
          <q-th
            v-for="col in props.cols"
            :key="col.name"
            :props="props"
            class="table_th text-primary"
          >
          <div class="table_th">{{ col.label }}</div>
          </q-th>
        </q-tr>
      </template>
    </q-table>
    <div
      style="height: 100%; overflow-y: scroll;"
      v-else
    >
      <q-table
        class="table-payment-card"
        grid
        :rows="paymentList"
        :columns="columns"
        :pagination="pagination"
        hide-bottom
        dense
      >
        <template v-slot:item="props">
          <div class="q-pa-xs col-xs-12 col-sm-6 col-md-4">
            <q-card >
              <q-card-section class="text-center" style="padding:5px 0 0 0" >
                Дата платежа:
                <span>{{props.row.nextDateOfPayment}}</span>
              </q-card-section>
              <q-card-section class="text-center" style="padding:0 0 5px 0" >
                Долг:
                <strong>{{props.row.remainSum}}</strong>
              </q-card-section>
              <q-separator />
              <q-list dense>
                <q-item v-for="col in props.cols.slice(2,4).filter(col => col.name !== 'desc')" :key="col.name">
                  <q-item-section>
                    <q-item-label>{{ col.label }}</q-item-label>
                  </q-item-section>
                  <q-item-section side>
                    <q-item-label caption>{{ col.value }}</q-item-label>
                  </q-item-section>
                </q-item>
              </q-list>
              <q-separator />
              <q-card-section class="text-center" style="padding:5px">
                Всего:
                <strong>{{props.row.persentAndDif}}</strong>
              </q-card-section>
            </q-card>
          </div>
        </template>
      </q-table>
    </div>
  </q-card-section>
</q-card>
</template>

<style lang="sass">
.payment-list-popup
  min-width: 60%
  &__title
    font-size: 1.4em
.scroll-area
  // height: 35em;
  height: 80vh
.my-sticky-header-table
  /* height or max-height is important */
  height: 100%
  .q-table__top,
  .q-table__bottom,
  thead tr:first-child th
    /* bg color is important for th; just specify one */
    background-color: #daf8e1
  thead tr th
    position: sticky
    font-size: 1em
    font-weight: 400
    color: $primary
    z-index: 1
  thead tr:first-child th
    top: 0
  /* this is when the loading indicator appears */
  &.q-table--loading thead tr:last-child th
    /* height of all previous header rows */
    top: 48px
.table-payment-card
  height: 100px
</style>

<style lang="sass">
.q-table__grid-content.row
  padding-bottom: 15px
</style>