<template>
  <input class="login-input" :value="value" type="text" />
</template>

<script lang="ts">
import { defineComponent } from 'vue'

export default defineComponent({
  props: {
    value: {
      type: String,
      required: true,
    }
  },
  setup (props) {
    

    return {}
  }
})
</script>

<style lang="sass" scoped>
.login-input
  color: red
</style>