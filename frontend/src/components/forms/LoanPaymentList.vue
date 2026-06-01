

<script setup lang="ts">
import { ref, toRef,reactive } from 'vue'
import { useUtils } from 'src/stores/modules/utils'

const isMobile = toRef(useUtils(),'isMobile')

defineProps({
  paymentList: Array
})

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
// const fullSum = ref(0)
</script>

<template>
  <div class="loan-calc-payment-list">
    <q-table
      v-if="!isMobile"
      :rows="paymentList"
      :columns="columns"
      row-key="name"
      flat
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
          <div class="table_th table-header-lbl">{{ col.label }}</div>
          </q-th>
        </q-tr>
      </template>
    </q-table>
    <q-table
      v-else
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
</template>

<style lang="sass" scoped>
.loan-calc-payment-list
  margin: 2em 0
  .table-header-lbl
    font-size: 1.3em
</style>