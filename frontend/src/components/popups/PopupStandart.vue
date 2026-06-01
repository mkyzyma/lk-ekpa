<script setup lang="ts">

interface Props {
  headerText: string
}

const { headerText } = defineProps<Props>()

</script>

<template>
  <q-dialog>
    <q-card style="min-width: 320px; max-height: 90vh" class="q-pa-none">
      <q-card-section class="row items-center q-pb-none ">
          <div class="text-h6">{{headerText}}</div>
          <q-space />
          <q-btn flat dense  icon="close" v-close-popup />
        </q-card-section>
      <q-card-section>
        <slot></slot>
      </q-card-section>
    </q-card>
  </q-dialog>
</template>

<style scoped>

</style>