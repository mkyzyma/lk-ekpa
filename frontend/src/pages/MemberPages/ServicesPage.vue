<script setup lang="ts">
import { useMemberInit } from 'src/composables/useMemberInit'
import ServiceCard from 'src/components/cards/ServiceCard.vue'
import { computed } from 'vue'
const { refresh } = useMemberInit()

const services = computed(() => [
        {
          name: 'Калькулятор займов',
          icon: 'calculate',
          route: { name: 'loan-calculator' }
        },
        {
          name: 'Калькулятор сбережений',
          icon: 'payments',
          route: { name: 'deposit-calculator' }
        },
        {
          name: 'Справки для госслужащих',
          icon: 'article',
          route: { name: 'references' },
          disabled: true
        },
        {
          name: 'Обращения',
          icon: 'chat',
          route: { name: 'appeals' },
          disabled: true
        },
      ])
</script>

<template>
  <q-pull-to-refresh
      @refresh='refresh'
      color="primary"
      bg-color="white"
    >
    <q-page class='bg-light-gray q-pt-xs service-catalog'>
      <div class="service-catalog__container">
        <service-card
          class="service-catalog__item"
          v-for="(service, index) in services"
          :key="index"
          :service="service"
          />
      </div>
  </q-page>
    </q-pull-to-refresh>
</template>

<style lang="sass" scoped>
.service-catalog
  &__container
    display: flex
    flex-wrap: wrap
  &__item
    flex: 0 1 50%
    @media screen and (max-width: 900px)
      flex: 0 1 100%
</style>
