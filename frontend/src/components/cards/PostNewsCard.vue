<script setup lang="ts">
import type {PostNews} from 'src/types/news/PostNewsType';

interface Props {
  postNews: PostNews
}

const { postNews } = defineProps<Props>()
</script>

<template>
  <q-card class="post-news-card">
    <q-card-section class="post-news-card__row">
      <p>{{ postNews.message }}</p>
    </q-card-section>
    <q-card-section class="post-news-card__row ">
      <div class="post-news-card__created-info">
        <span class="author">{{ postNews.author }}</span>
        <span class="created">{{ $filters.dateFormat(postNews.created_at) }}</span>
      </div>
    </q-card-section>
  </q-card>
</template>

<style lang="sass" scoped>
.post-news-card
  display: flex
  flex-direction: column
  padding: 8px 16px
  margin-bottom: 12px
  &__row
    display: flex
    flex-direction: row
    padding: 0
    &:last-child
      justify-content: flex-end
    p
      margin: 0
      font-size: 1.1em
  &__created-info
    display: flex
    flex-direction: column
    align-items: flex-end
    color: $secondary
    font-size: .9em
    line-height: 1.2em
</style>