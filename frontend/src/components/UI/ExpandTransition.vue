<script setup lang="ts">
import { ref } from 'vue'
const content = ref()

const enter = (element) => {
  const width = getComputedStyle(element).width

  element.style.width = width;
  element.style.position = 'absolute';
  element.style.visibility = 'hidden';
  element.style.height = 'auto';

  const height = getComputedStyle(element).height;

  element.style.width = null;
  element.style.position = null;
  element.style.visibility = null;
  element.style.height = 0;

  getComputedStyle(element).height;

  requestAnimationFrame(() => {
    element.style.height = height;
  })
}
const afterEnter = (element) => {
  element.style.height = 'auto';
}
const leave = (element) => {
  const height = getComputedStyle(element).height;
      
  element.style.height = height;

  getComputedStyle(element).height;

  requestAnimationFrame(() => {
    element.style.height = 0;
  });
}

</script>

<template>
  <transition
    name="expand"
    ref="content"
    @enter="enter"
    @after-enter="afterEnter"
    @leave="leave"
  >
  <slot />
  </transition>
</template>

<style lang="sass" scoped>
.expand-enter-active,
.expand-leave-active
  transition: height .5s ease-in-out
  overflow: hidden
.expand-enter,
.expand-leave-to
  height: 0
</style>