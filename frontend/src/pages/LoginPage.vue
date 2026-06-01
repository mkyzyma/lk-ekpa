<template>
  <q-page class='login-page bg-grey-2 window-height window-width row justify-center items-center'>
    <div class="column">
      <div class='row justify-center q-pb-md'>
        <img src='~assets/icons/logotype.svg' class='login-page__logotype'>
      </div>
      <div class="row">
        <q-card class='login-page__form-card bg-white'>
          <q-card-section v-if='!isPhoneVerificationCodeSended'>
            <q-form class='auth-form q-gutter-md' @submit.prevent='submit'>
                <q-input
                  outlined
                  v-if="!isPhoneVerificationCodeSended"
                  v-model="id"
                  type='text'
                  label='Номер книжки пайщика'
                  :readonly='isPhoneVerificationCodeSended'
                  maxlength="5"
                  color="primary"
                  mask="#####"
                >
                  <template v-if='id' v-slot:append>
                    <q-icon name='close' color="grey-6" @click.stop='id = ""' class='cursor-pointer' />
                  </template>
                  <template v-slot:prepend>
                    <q-icon name='o_account_circle'/>
                  </template>
                </q-input>
                <q-input
                  outlined
                  v-if='!isPhoneVerificationCodeSended'
                  v-model='phone'
                  type='text'
                  label='Номер телефона'
                  mask='+7 (###) ###-####'
                  color="primary"
                >
                  <template v-slot:prepend>
                    <q-icon name='o_phone' />
                  </template>
                  <template v-if='phone' v-slot:append>
                    <q-icon name='close' color="grey-6" @click.stop='phone = ""' class='cursor-pointer' />
                  </template>
                </q-input>
              <q-btn outline color="primary" unelevated size='lg' type='submit' label='Вход' v-if="!isPhoneVerificationCodeSended" />
            </q-form>
          </q-card-section>
          <q-card-section class="column items-center q-gutter-y-md" v-else>
            <q-input
              outlined
              lazy-rules
              v-if='isPhoneVerificationCodeSended'
              v-model='code'
              type='text'
              autocomplete="one-time-code"
              maxlength="5"
              color="primary"
              debounce="500"
              class="login-page__verification-code-input"
              input-class="text-center"
              bottom-slots
            >
              <template v-slot:hint>
                <div class="hint-verification-code">код подтверждения</div>
              </template>
            </q-input>
            <q-btn
              flat
              class='full-width login-page__resend-verification-code'
              :color="!resendSmsCodeHover ? 'grey-7' : 'primary'"
              @click="resendPhoneVerificationCode"
              @mouseover="resendSmsCodeHover = true"
              @mouseout="resendSmsCodeHover = false"
              >Отправить новый код подтверждения</q-btn>
          </q-card-section>
        </q-card>
      </div>
    </div>
  </q-page>
</template>

<script lang="ts">
import { computed, defineComponent, reactive, Ref, ref, watch } from 'vue'
import type { AuthRequestVerificationCode, AuthRequestLogin } from '@/types/AuthTypes'
import { useAuthStore } from '../stores/auth'
import { useRouter } from 'vue-router'
import { useQuasar } from 'quasar'

export default defineComponent({
  setup() {
    const authStore = useAuthStore()
    const router = useRouter()
    const $q = useQuasar()
    
    const id: Ref<string> = ref('')
    const phone: Ref<string> = ref('')
    const code: Ref<string> = ref('')
    const isPhoneVerificationCodeSended: Ref<boolean> = ref(false)
    const phoneNormalized = computed<string>(() => phone.value.replace(/\D/g, ''))
    const requestDataVerificationCode: AuthRequestVerificationCode = reactive({ id, phone: phoneNormalized })
    const requestDataForLogin: AuthRequestLogin = reactive({ phone: phoneNormalized, phoneVerificationCode: code})
    const resendSmsCodeHover: Ref<boolean> = ref(false)

    watch(phoneNormalized, () => {
      if(phoneNormalized.value === '789') phone.value = '+7 (9' 
    })

    watch(code, () => {
      if(code.value.length === 5) login()
    })

    const validate = (requestDataVerificationCode: AuthRequestVerificationCode) => {
      if (!requestDataVerificationCode.id || requestDataVerificationCode.id === '0') return 'Некорректный номер книжки пайщика'
      if (requestDataVerificationCode.phone.length < 11) return 'Некорректный номер телефона'
      return
    }

    const submit = async () => {
      const message = validate(requestDataVerificationCode)
      if (message) {
        $q.notify({ message, color: 'grey-7' })
        } else {
        try {
          await authStore.sendVerificationCode(requestDataVerificationCode)
          isPhoneVerificationCodeSended.value = !isPhoneVerificationCodeSended.value
        } catch (error) {
          isPhoneVerificationCodeSended.value = false
        }
      }
    }
    
    const login = async () => {
      try {
        await authStore.login(requestDataForLogin)
        router.replace({ name: 'dashboard' })
      } catch (error) {
        throw new Error(`Got error in login: ${error}`)
      }
    }

    const resendPhoneVerificationCode = async () => {
      await authStore.resendVerificationCode(requestDataVerificationCode)
    }

    return {
      id,
      phone,
      code,
      submit,
      login,
      resendPhoneVerificationCode,
      resendSmsCodeHover,
      isPhoneVerificationCodeSended
    }
  }
})
</script>

<style lang="sass" scoped>
.login-page
  &__logotype
    width: 300px
    height: 150px
  &__form-card
    width: 400px
    @media screen and (max-width: 375px)
      width: 350px
    @media screen and (max-width: 320px)
      width: 310px
    .auth-form
      display: flex
      flex-direction: column
  &__verification-code-input
    width: 150px
    font-size: 2.5em
    line-height: 1em
    text-align: center
    .hint-verification-code
      text-align: center
      color: $primary
      font-size: 1em
      @media screen and (max-width: 375px)
        font-size: .9em
  &__resend-verification-code
    font-size: 1em
    @media screen and (max-width: 375px)
      font-size: .9em
    @media screen and (max-width: 320px)
      font-size: .78em
</style>
