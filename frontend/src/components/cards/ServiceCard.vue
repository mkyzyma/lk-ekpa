<script setup lang="ts">
import { toRef } from 'vue'
import { useUtils } from 'src/stores/modules/utils'
import { useRouter } from 'vue-router'
const isMobile = toRef(useUtils(), 'isMobile')

const router = useRouter()

const toRoute = (service) => {
  if(!service.disabled) {
    router.push(service.route)
  }
}

defineProps({
  service: Object
})
</script>

<template>
  <div class="service-card" :class="{'q-pa-sm': isMobile, 'q-pa-md': !isMobile}">
    <q-card  @click="toRoute(service)" class="service-card__container q-pl-md q-pr-sm q-py-sm bg-primary text-white" :style="service.disabled ? 'cursor: not-allowed !important' : 'cursor: pointer'">
      <q-card-section class="row justify-between q-pa-none items-center">
        <div class="service-card__label col-7 column">
          <div :class="{'disabled': service.disabled}">{{service.name}}</div>
          <div v-if="service.disabled" class="development">В разработке</div>
        </div>
        <div class="col-5 column items-end">
          <q-icon
            :name="service.icon"
            :color="service.disabled ? 'grey-5' : '#fff'"
            class="icon" />
        </div>
      </q-card-section>
    </q-card>
  </div>
</template>

<style lang="sass" scoped>
.service-card
  &__container
    cursor: pointer
    border-radius: 1.4em
    transition: all .3s ease
    &:hover
      transform: scale(1.03)
      background: $green-10 !important
    .icon
      $icon-size: 8em
      font-size: $icon-size
      @media screen and (max-width: 1060px)
      font-size: $icon-size - .1em
      @media screen and (max-width: 500px)
        font-size: $icon-size - .2em
      @media screen and (max-width: 400px)
        font-size: $icon-size - .5em
      @media screen and (max-width: 360px)
        font-size: $icon-size - .7em
      @media screen and (max-width: 330px)
        font-size: $icon-size - 2.8em
  &__label
    $font-size-lbl: 2.5em
    $line-height-lbl: 1.2em
    line-height: $line-height-lbl
    font-size: $font-size-lbl
    @media screen and (max-width: 1060px)
      font-size: $font-size-lbl - .1em
    @media screen and (max-width: 500px)
      font-size: $font-size-lbl - .2em
    @media screen and (max-width: 400px)
      font-size: $font-size-lbl - .5em
    @media screen and (max-width: 360px)
      font-size: $font-size-lbl - .7em
    @media screen and (max-width: 300px)
      font-size: $font-size-lbl - 1em
.disabled
  text-decoration: line-through
.development
  font-size: .4em
  color: $red-5
  line-height: 1em
</style>