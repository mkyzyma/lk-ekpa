<script setup lang="ts">
import { computed, toRef } from 'vue'
import TabType from 'src/types/TabType'

import { useNotificationStore } from 'src/stores/modules/notification'
const notificationLength = toRef(useNotificationStore(), 'notificationLength')
import { useRoute } from 'vue-router'

const activeRoute = computed(() => useRoute().name)

const tabs = computed<TabType[]>(() => {
  return [
    {
      displayName: 'Главная',
      route: { name: 'dashboard' },
      icon: 'o_account_circle'
    },
    {
      displayName: 'Сбережения',
      route: { name: 'deposit' },
      icon: 'o_payments'
    },
    {
      displayName: 'Займы',
      route: { name: 'loan' },
      icon: 'o_currency_ruble',
      child: [
        'loan',
        'guarantee',
      ]
    },
    {
      displayName: 'Сообщения',
      route: { name: 'notification' },
      icon: 'o_notifications',
      badge: notificationLength.value
    },
    // {
    //  displayName: 'Услуги',
    //  route: { name: 'services' },
    //  icon: 'o_calculate',
    //  child: [
    //    'loan-calculator',
    //    'deposit-calculator',
    //    'references',
    //    'appeals'
    //  ]
    // }
  ]
})
</script>

<template>
  <ul class="footer-menu">
    <li class="footer-menu__item "
      v-for="tab, index in tabs"
      :key="index"
      @click="$router.push(tab.route)"
      :class="{'active-tab': activeRoute === tab.route.name || tab.child?.includes(activeRoute), 'with-badge': tab.badge > 0 }"
      :badge="tab.badge"
    >
    <q-icon class="item__icon" size="sm"  :name="tab.icon"/>
    <span class="item__text ">{{ tab.displayName }}</span>
    </li>
  </ul>
</template>

<style lang="sass" scoped>
.footer-menu
  display: flex
  flex-direction: row
  list-style: none
  margin: 0
  padding: 0
  margin-bottom: .2rem
  background: #fff
  border-radius: 5px
  box-shadow: 0px 0px 9px 0px rgba(34, 60, 80, 0.35)
  &__item
    padding: .5rem
    display: flex
    flex-direction: column
    align-items: center
    transition: all .5s ease-out
    cursor: pointer
    color: $grey-6
    &.active-tab
      color: $primary
    &.with-badge
      position: relative
      &::after
        content: attr(badge)
        display: block
        width: auto
        height: 1rem
        background: $primary
        position: absolute
        top: 0rem
        right: .2rem
        color: #fff
        text-align: center
        font-weight: 500
        border-radius: 5px
        line-height: 1rem
        padding: 0 .3rem
        font-size: .8rem
    .item
      &__icon
        width: 40px
      &__text
        font-size: 1rem
        @media screen and (max-width: 414px)
          font-size: .9rem
        @media screen and (max-width: 393px)
          font-size: .8rem
        @media screen and (max-width: 360px)
          font-size: .7rem
        @media screen and (max-width: 320px)
          font-size: .6rem
</style>
