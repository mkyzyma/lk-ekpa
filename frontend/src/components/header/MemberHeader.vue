<script setup lang="ts">
import { useAuthStore } from 'src/stores/auth'
import TabHeader from 'src/components/header/TabHeader.vue'
import { useMemberStore } from 'src/stores/modules/member'
import { useUtils } from 'src/stores/modules/utils'
import TabType from 'src/types/TabType'
import { computed, ref, toRef } from 'vue'
import { useRoute } from 'vue-router'

const isMobile = toRef(useUtils(), 'isMobile')

interface Props {
  tabs: TabType[]
}

const { tabs } = defineProps<Props>()
const { logout } = useAuthStore()

const visibleUserMenu: boolean = ref(false)
const activeRoute = computed(() => useRoute().name)
const displayName = toRef<string>(useMemberStore(), 'displayName')

</script>

<template>
  <q-header class="bg-white text-black header" elevated >
    <div class="header__container">
      <div class="header__main-row q-py-none row justify-between">
        <div @click="$router.push({name: 'dashboard'})" class="main-logo row items-center cursor-pointer">
          <q-avatar>
            <img src='~/assets/icons/logotype.night.svg' style="width: 30px; height: 30px">
          </q-avatar>
          <span class="main-logo__text text-weight-medium q-px-sm text-h5">КСП ЭКПА</span>
        </div>
        <div class="lk-logo row items-center header__controls">
          <span class="lk-logo__text q-px-sm">Личный кабинет</span>
          <q-separator color="grey-4" class="q-my-xs" vertical />
          <q-btn v-if="!isMobile" flat class="q-mx-xs" round dense color="grey-8" icon='person' @mouseover="visibleUserMenu = true"/>
          <q-btn v-else flat class="q-mx-xs" round dense color="grey-8" icon='person' @click="visibleUserMenu = !visibleUserMenu"/>
          <q-card class="member-dropdown-menu" v-show="visibleUserMenu"  @mouseleave="visibleUserMenu = false">
            <q-list style='min-width: 200px'>
              <q-item class="column q-gutter-sm">
                <q-item-section class="member-dropdown-menu__username text-primary">{{ displayName }}</q-item-section>
                <!-- <q-item-section><a class="member-dropdown-menu__link" @click="$router.push({name: 'profile'})">управление профилем</a></q-item-section> -->
              </q-item>
              <q-separator/>
              <q-item class="logout" dense clickable >
                <q-item-section  @click='logout'>
                  <div class="row items-center"><span>выйти</span><q-icon class="q-px-sm" name="logout"/> </div>
                </q-item-section>
              </q-item>
            </q-list>
          </q-card>
        </div>
      </div>
      <q-separator color="grey-4" class="q-mx-sm"/>
      <div v-if="!isMobile" class="q-px-none q-mx-sm row justify-start">
        <tab-header
          v-for="(tab, index) in tabs"
          :key="index"
          :tab="tab"
          :activeRoute="activeRoute"
        >
        </tab-header>
      </div>
    </div>
  </q-header>
</template>

<style lang="sass" scoped>
.main-logo
  &__text
    @media screen and (max-width: 355px)
      padding: 0px
      font-size: 1.2rem
.lk-logo
  &__text
    @media screen and (max-width: 355px)
      font-size: .7rem

.logout
  &:hover
    background: $grey-3
</style>