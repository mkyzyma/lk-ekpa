<script setup lang="ts">
import { useMemberInit } from 'src/composables/useMemberInit'
import { useGuaranteeStore } from 'src/stores/modules/guarantee'
import GuaranteeCard from 'src/components/cards/GuaranteeCard.vue'
import { toRef, ref, watch } from 'vue'
import { useUtils } from 'src/stores/modules/utils'
import { useRouter } from 'vue-router'
const isMobile = toRef(useUtils(), 'isMobile')
const router = useRouter()

const { refresh } = useMemberInit()

const { guaranties } = useGuaranteeStore()
const model = ref('guarantee')

watch(model, () => {
  router.push({ path: model.value})
})
</script>

<template>
  <q-pull-to-refresh
      @refresh='refresh'
      color="primary"
      bg-color="white"
    >
    <q-page class="q-gutter-y-md">
      <div class="row justify-center" v-if="isMobile">
        <q-btn-toggle
          v-model="model"
          class="my-custom-toggle"
          rounded
          push
          unelevated
          toggle-color="blue-grey-7"
          color="white"
          text-color="blue-grey-7"
          :options="[
            {label: 'Займы', value: 'loan'},
            {label: 'Поручительства', value: 'guarantee'}
          ]"
      />
      </div>
      <template v-if="guaranties.length">
        <div
          v-for="guarantee in guaranties"
          :key="guarantee.id"
          class="row justify-center"
          >
          <guarantee-card :guarantee="guarantee" />
        </div>
      </template>
      <div class="full-width text-center text-primary text-h5" v-else>
        Поручительств нет
      </div>
    </q-page>
    </q-pull-to-refresh>
</template>
