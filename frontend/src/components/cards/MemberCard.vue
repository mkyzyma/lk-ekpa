<script setup lang="ts">
import { computed, ref, toRef } from 'vue'
import { dateFormat, getYears} from 'src/utils/utlisDate'
import { MemberCardData } from 'src/types/member'
import { useUtils } from 'src/stores/modules/utils'

const isMobile = toRef(useUtils(), 'isMobile')

interface Props {
  mainData: MemberCardData
}

const props = defineProps<Props>()
const visibleQuestion = ref(false)

const visibleName = computed<string>(()=> {
  const { displayName } = props.mainData    
  return displayName.toLowerCase().split(' ').map(n => `${n[0].toUpperCase()}${n.slice(1)}`).join(' ')
})

const personPayPercent = computed<string>(() => {
  const { joinDate } = props.mainData
  return getYears(dateFormat(joinDate)) > 10 ? '10%' : '20%'
})
</script>

<template>
  <q-card class="member-card column q-pa-md">
    <q-card-section class="member-card__row">
      <span class='member-card__username'>{{ visibleName }}</span>
    </q-card-section>
    <q-card-section class="member-card__row">
      <span class="member-card__ttl">Номер книжки</span>
      <span class="member-card__lbl">{{ mainData.id }}</span>
    </q-card-section>
    <q-card-section class="member-card__row">
      <span class='member-card__ttl'>Дата вступления</span>
      <span class="member-card__lbl">{{ $filters.dateFormat(mainData.joinDate) }}</span>
    </q-card-section>
    <!-- <q-card-section class="member-card__row">
      <span class='member-card__ttl'>Процент по паевому взносу
        <span v-if="!isMobile" class="material-icons-outlined" style="cursor: help">
          help_outline
        <q-tooltip class="text-center">
          Размер обязательного вклада<br>при оформлении займа<br>(процент от суммы займа)
        </q-tooltip>
        </span>
        <span v-else @click="visibleQuestion = !visibleQuestion" class="material-icons-outlined" style="cursor: help">
          help_outline
        <q-tooltip v-model="visibleQuestion" class="text-center">
          Размер обязательного вклада<br>при оформлении займа<br>(процент от суммы займа)
        </q-tooltip>
        </span>      
      </span>
      <div class="member-card__lbl">{{ personPayPercent }}</div>
    </q-card-section> -->
  </q-card>
</template>

<style lang="sass" scoped>
.member-card
  &__row
    display: flex
    flex-direction: column
    padding: 0
    padding-bottom: .8rem
    &:last-child
      padding-bottom: 0
  &__username
    font-size: 1.6em
    line-height: 1.4em
    font-weight: 500
    color: $green-10
  &__ttl
    color: $secondary
    font-size: .95em
    line-height: .95em
  &__lbl
    font-weight: 500
    color: $green-10
    font-size: 1.25em
</style>