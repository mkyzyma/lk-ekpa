<template>
  <input type="text" :value="value" @input="$emit('update:value', $event.target.value)">
</template>

<script setup lang="ts">
  const props = defineProps({
    value: {
      required: true,
      type: String,
    }
  })
</script>

<style scoped>

</style>