import { boot } from 'quasar/wrappers'
import { useAuthStore } from 'src/stores/auth'

export default boot(({ router }) => {

  router.beforeEach(async (to, from, next) => {
    const {refreshAccessToken, accessToken } = useAuthStore()
    if (to.matched.some(record => record.meta.requiresAuth)) {
      if (!accessToken) {
        try {
          await refreshAccessToken()
          next()
        } catch {
          if (from.name !== 'login') {
            next({
              name: 'login',
              query: { redirect: to.fullPath }
            })
          }
        }
      } else {
        next()
      }
    }
    else if (to.matched.some(x => x.name === 'login')) {
      try {
        await refreshAccessToken()
        next({ name: 'dashboard' })
      } catch {
        next()
      }
    }
     else {
      next()
    }
  })

  router.onError(async (error) => {
    console.error(error)
  })
})