<script setup lang="ts">
import { computed, watchEffect, toRef } from 'vue'
import MemberHeader from 'src/components/header/MemberHeader.vue'
import { useMemberStore } from 'src/stores/modules/member'
import { useQuasar } from 'quasar'
import { useUtils } from 'src/stores/modules/utils'
import TabType from 'src/types/TabType'
import { useNotificationStore } from 'src/stores/modules/notification'
import DownloadingSpinner from 'src/components/UI/DownloadingSpinner.vue'
import FooterMenu from 'src/components/mobile/FooterMenu.vue'


const { setMobile } = useUtils()
const $q = useQuasar()
const { initMember } = useMemberStore()

const notificationLength = toRef(useNotificationStore(), 'notificationLength')
const downloadingPDF = toRef(useNotificationStore(), 'downloadingPDF')

const loading = toRef<boolean>(useMemberStore(), 'loading')
const isMobile = computed<boolean>(() => $q.screen.width < 770)

initMember()

watchEffect(() => {
  setMobile(isMobile.value)
})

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
      icon: 'icon-dashboard-deposit'
    },
    {
      displayName: 'Займы',
      route: { name: 'loan' },
      icon: 'icon-dashboard-loan'
    },
    {
      displayName: 'Поручительства',
      route: { name: 'guarantee' },
      icon: 'icon-dashboard-loan-guarantee'
    },
    {
      displayName: 'Сообщения',
      route: { name: 'notification' },
      icon: 'notifications',
      badge: notificationLength.value
    },
    //{
    //  displayName: 'Услуги',
    //  route: { name: 'services' },
    //  icon: 'calculate',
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
  <q-layout view="hHh Lpr lFf" class="bg-grey-1" :style="isMobile && 'padding-bottom: 60px'">
    <downloading-spinner v-if="downloadingPDF"/>
    <member-header :tabs="tabs" />
    <q-page-container class="container">
      <router-view v-if="!loading" />
      <div class="fixed-center" v-else>
        <q-spinner-cube
          color="primary"
          size="5em"
        />
      </div>
    </q-page-container>
    <div v-if="isMobile" class="footer-container">
      <footer-menu />
    </div>
  </q-layout>
</template>

<style lang="sass" scoped>
.footer-container
  position: fixed
  bottom: 0
  left: 0
  width: 100%
  display: flex
  flex-direction: row
  justify-content: center
</style>
