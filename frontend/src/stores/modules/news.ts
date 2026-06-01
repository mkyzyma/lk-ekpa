import { defineStore } from 'pinia'
import { axiosAuthenticated } from 'src/boot/axios'
import { PostNews } from 'src/types/news/PostNewsType'

export const useNewsStore = defineStore(
  'news',
  {
    state: () => ({
      news: [] as PostNews[],
      total: 0 as number,
      visibleLoading: false as boolean
    }),
    getters: {
    },
    actions: {
      async getNews (limit = 5, page = 1) {
        this.visibleLoading = true
        const { 
          data: {
             data,
             total
            } 
          } = await axiosAuthenticated.get(`member/news?posts=${limit}&page=${page}`)
        if (page === 1) {
          this.news = data
        } else {
          this.news.push(...data)
        }
        this.total = total
        this.visibleLoading = false
      },
  }
})