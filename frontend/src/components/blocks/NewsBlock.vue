<script setup lang="ts">
import { computed, onMounted, ref, toRefs, Ref } from 'vue'
import PostNewsCard from 'src/components/cards/PostNewsCard.vue'
import { useNewsStore } from 'src/stores/modules/news'

const targetForReqNewsPosts: Ref<HTMLElement | null> = ref(null)
const page: Ref<number> = ref(1)
const limit = 5
const { news, visibleLoading, total } = toRefs(useNewsStore())
const { getNews } = useNewsStore()
  

const postsNewsAreFull = computed<boolean>(()=>  limit * page.value < total.value)

const getMoreNews = () => {
  page.value = page.value + 1
  getNews(limit, page.value)
}


onMounted(async() => {
  await getNews(limit, page.value)
})

</script>

<template>
  <div class="news-block">
    <template v-if="news.length">
      <post-news-card
        v-for="postNews in news"
        :key="postNews.id"
        :postNews="postNews"
      />
      <div class="news-block__spinner" v-show="visibleLoading">
        <q-spinner-puff
            color="primary"
            size="2em"
          />
      </div>
      <div
        v-if="postsNewsAreFull"
        @click="getMoreNews"
        class="more-news full-width row justify-center q-py-sm cursor-pointer"
      >
        <span>показать еще</span>
      </div>
      <div ref="targetForReqNewsPosts"></div>
    </template>
    <div class="text-center text-primary text-h5" v-else>
      Новостей пока нет
    </div>
  </div>
</template>

<style lang="sass" scoped>
.news-block
  display: flex
  flex-direction: column
  margin-left: 14px
  @media screen and (max-width: 1023px)
    margin-left: 0
    margin-top: 1rem
  &__spinner
    display: flex
    flex-direction: row
    justify-content: center
  .more-news
    color: $primary
    border-radius: 5px
    &:hover
      background-color: #daf8e1
      font-weight: 600
</style>