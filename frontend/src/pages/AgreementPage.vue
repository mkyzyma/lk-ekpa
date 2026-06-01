<script setup lang="ts">
import { ref } from 'vue'
import { useAuthStore } from 'src/stores/auth'
import { useRouter } from 'vue-router'
import AgreementCookie from 'src/components/agreements/AgreementCookie.vue'
import AgreementInternal from 'src/components/agreements/AgreementInternal.vue'
const { acceptAgreements } = useAuthStore()

const router = useRouter()

const isDetailToggled = ref(false)
const detailTarget = ref('')
const agreements = ref([])
const agreementsOptions = ref([
        { label: 'Принимаю соглашение КСП «ЭКПА»', value: 'ekpa' },
        { label: 'Принимаю соглашение о файлах cookie', value: 'cookie' }
      ])

const onDetailInternalClick = async () => {
  isDetailToggled.value = true
  detailTarget.value = 'ekpa'
}
const onDetailCookieClick = async () => {
  isDetailToggled.value = true
  detailTarget.value = 'cookie'
}
const submit = async () => {
  try {
    if (agreements.value.length === 2) {
      await acceptAgreements()
    }
  } catch {
    router.replace({ name: 'login' })
  }
}
const submitCookie = async () => {
  if (agreements.value.indexOf('cookie') < 0) {
    agreements.value.push('cookie')
  }
  isDetailToggled.value = false
}
const submitInternal = async () => {
  if (agreements.value.indexOf('ekpa') < 0) {
    agreements.value.push('ekpa')
  }
  isDetailToggled.value = false
}
const resetCookie = async () => {
  agreements.value = agreements.value.filter((x) => x !== 'cookie')
  isDetailToggled.value = false
}
const resetInternal = async () => {
  agreements.value = agreements.value.filter((x) => x !== 'ekpa')
  isDetailToggled.value = false
}
</script>

<template>
  <q-page class='page bg-light row justify-center items-center'>
    <div class='column' v-if='!isDetailToggled'>
      <div class='row col-12 justify-center'>
        <p class='text-h6 text-center text-dark'>Пользовательские соглашения</p>
      </div>
      <div class='row'>
        <q-card flat bordered class='bg-white detail-card'>
          <q-card-section class='detail-section cursor-pointer' clickable @click='onDetailInternalClick'>
            <q-icon name='o_file_copy' size="xl" color='dark'/>
            <span class='text-primary text-italic q-ml-sm'>Соглашение КСП «ЭКПА»</span>
          </q-card-section>
          <q-separator />
          <q-card-section class='detail-section cursor-pointer' @click='onDetailCookieClick'>
            <q-icon name='o_file_copy' size="xl" color='dark'/>
            <span class='text-primary text-italic q-ml-sm'>Соглашение о хранении файлов cookie</span>
          </q-card-section>
        </q-card>
      </div>
      <div class='row'>
        <q-card flat bordered class='bg-white form-card'>
          <q-card-section>
            <div>
              <q-form class='q-gutter-md' @submit='submit'>
                <q-option-group
                  v-model="agreements"
                  :options="agreementsOptions"
                  color="green"
                  type="checkbox"
                />
                  <div>
                    <q-btn
                      :disabled='!agreements.some((x) => x === "ekpa") || !agreements.some((x) => x === "cookie")'
                    outline unelevated color='primary' size='lg' class='full-width' type='submit' label='Продолжить' />
                   </div>
              </q-form>
            </div>
          </q-card-section>
        </q-card>
      </div>
    </div>
    <q-card v-if='isDetailToggled && detailTarget === "ekpa"' flat bordered class='bg-white detail-form-card'>
      <q-card-section class='col-12'>
        <q-form class='q-gutter-md' @submit='submitInternal' @reset='resetInternal'>
          <agreement-internal />
          <div class='row q-gutter-md justify-center'>
            <q-btn outline unelevated color='primary' class='col-md-auto' type='submit' label='Принять' />
            <q-btn outline unelevated color='green-7' class='col-md-auto' type="reset" label='Отклонить' />
          </div>
        </q-form>
      </q-card-section>
    </q-card>
    <q-card v-if='isDetailToggled && detailTarget === "cookie"' flat bordered class='bg-white detail-form-card'>
      <q-card-section class='col-12'>
        <q-form class='q-gutter-md' @submit='submitCookie' @reset='resetCookie'>
          <agreement-cookie />
          <div class='row justify-center'>
            <q-btn outline unelevated color='primary' class='q-ma-xs col-md-auto' type='submit' label='Принять' />
            <q-btn outline unelevated color='green-7' class='q-ma-xs col-md-auto' type="reset" label='Отклонить' />
          </div>
        </q-form>
      </q-card-section>
    </q-card>
  </q-page>
</template>

<style lang="sass" scoped>
.page
  padding: 20px
.bg-light
  background-color: $grey-2
.detail-card
  width: 400px
  margin-bottom: 10px
.detail-section:hover
  background-color: $grey-2
.form-card
  width: 400px
.detail-form-card
  width: 100%
</style>