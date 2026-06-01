<script setup lang="ts">

</script>

<template>
  <div class="downloading-spinner full-height full-width column justify-center items-center">
    <q-spinner-cube
       class="preloader"
       color="white"
       size="70px"/>
    <div class="q-pt-xs text-center text-preloader text-white " id="custom-preloader">Загрузка документа
    <span class="text-h6">.</span>
    <span class="text-h6">.</span>
    <span class="text-h6">.</span></div>
  </div>
</template>

<style lang="sass" scoped>
.downloading-spinner
  background-color: $grey-10
  position: absolute
  z-index: 10000
  opacity: 0.45
  .preloader
    opacity: 1
  .text-preloader
    font-size: 1.5em
</style>