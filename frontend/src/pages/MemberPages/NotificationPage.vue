<script setup lang="ts">
import { useMemberInit } from 'src/composables/useMemberInit'
import { useNotificationStore } from 'src/stores/modules/notification'
import { onUnmounted, toRefs } from 'vue'
const { refresh } = useMemberInit()
const { unreadedNotifications, readedNotifications } =  toRefs(useNotificationStore())

const { downloadPdfFile, readAllNotification } = useNotificationStore()


onUnmounted(() => {
  readAllNotification()
})

</script>

<template>
  <q-pull-to-refresh
      @refresh='refresh'
      color="primary"
      bg-color="white"
    >
    <q-page>
      <template v-if="unreadedNotifications.length || readedNotifications.length">
      <div v-if="unreadedNotifications.length">
        <p class="text-center text-body1 q-mb-xs">Новые уведомления:</p>
      <div class="row justify-center">
        <q-chat-message
         v-for="notification in unreadedNotifications"
         :key="notification.id"
          class="my-message q-pa-sm col-8 col-lg-8 col-md-10 col-sm-10 col-xs-12"
        >
          <div class="column">
            <div class="q-py-xs text-body1">{{ notification.message }}</div>
            <div class="row" v-if="notification.files.length">
              <div
                v-for="file in notification.files"
                :key="file.id"
                class="q-mb-sm"
              >
                <a style="color:darkblue; border-bottom: 1px solid black" class="attached_file_name cursor-pointer q-mr-sm text-weight-bold text-black"  target="_blank"  @click="downloadPdfFile(file.filename)">
                  <q-icon name="attach_file" class="q-pb-xs" />
                  <span class="">{{file.file_description}}</span>
                </a>
              </div>
            </div>
          </div>
          <template v-slot:stamp>
            <div class="row justify-between send-info">
              <div class="col column justify-end date">
                <span>{{ $filters.dateFormat(notification.createdAt) }}</span>
              </div>
              <div class="col text-right sender">
                <p class="q-mb-xs">{{notification.sender}}</p>
                <a
                  class="q-ml-xs text-black"
                  style="text-decoration: none"
                  v-for="phone, index in notification.contact.split(',')"
                  :key="index"
                  :href="`tel:${phone}`">{{phone}}</a>
              </div>
            </div>
          </template>
        </q-chat-message>
      </div>
      </div>
      <div v-if="readedNotifications.length">
        <p class="text-center text-body1 q-mb-xs">Прочитанные уведомления:</p>
        <div class="row justify-center">
          <q-chat-message
            v-for="notification in readedNotifications"
            :key="notification.id"
            class="my-message q-pa-sm col-8 col-lg-8 col-md-10 col-sm-10 col-xs-12"
            bg-color="green-2"
            >
              <div class="column">
                <div class="q-py-xs text-body1">{{ notification.message }}</div>
                <div v-if="notification.files.length" class="row">
                  <div
                    v-for="file in notification.files"
                    :key="file.id"
                    class="q-mb-xs"
                  >
                    <a style="color:darkblue; border-bottom: 1px solid black" class="attached_file_name cursor-pointer q-mr-sm text-weight-bold text-black"  target="_blank"  @click="downloadPdfFile(file.filename)">
                      <q-icon name="attach_file" class="q-pb-xs" />
                      <span class="">{{file.file_description}}</span>
                    </a>
                  </div>
                </div>
              </div>
              <template v-slot:stamp>
                <div class="row justify-between send-info">
                  <div class="col column justify-end date">
                    <span>{{ $filters.dateFormat(notification.createdAt) }}</span>
                  </div>
                  <div class="col text-right sender">
                    <p class="q-mb-xs">{{notification.sender}}</p>
                    <a
                      class="q-ml-xs text-black "
                      style="text-decoration: none"
                      v-for="phone, index in notification.contact.split(',')"
                      :key="index"
                      :href="`tel:${phone}`">{{phone}}</a>
                  </div>
                </div>
              </template>
        </q-chat-message>
        </div>
      </div>
      </template>
      <div class="text-center text-primary text-h5" v-else>
        Сообщений нет
      </div>
    </q-page>
    </q-pull-to-refresh>
</template>

<style lang="sass">
.q-message
  .q-message-container
    div
      width: 100%
      .q-message-text
        padding: 7px
</style>

<style lang="sass" scoped>
.send-info
  font-size: .8rem
  .date
    flex-basis: 30%
  .sender
    flex-basis: 70%
  @media screen and (max-width: 360px)
    font-size: .7rem
</style>

