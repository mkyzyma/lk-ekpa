import { boot } from 'quasar/wrappers';
import axios, { AxiosInstance } from 'axios';
import { useAuthStore } from 'src/stores/auth';

declare module '@vue/runtime-core' {
  interface ComponentCustomProperties {
    $axios: AxiosInstance;
  }
}

const withCredentials = true

const baseURL = 'https://owa.lk.ekpa.ru'


const axiosUnauthenticated = axios.create({ baseURL: baseURL, withCredentials });

const axiosAuthenticated = axios.create({ baseURL: baseURL, withCredentials });

export default boot(({ app, router }) => {

  const authStore = useAuthStore()

  axiosAuthenticated.interceptors.request.use(
    (configuration) => {
      configuration.headers['Access-Control-Allow-Credentials'] = true
      if (authStore.accessToken) {
        configuration.headers.Authorization =
          'Bearer ' + authStore.accessToken
      } else {
        delete configuration.headers.Authorization
      }
      return configuration
    }
  )

  axiosUnauthenticated.interceptors.request.use(
    (configuration) => {
      configuration.headers['Access-Control-Allow-Credentials'] = true
      if (authStore.accessToken) {
        configuration.headers.Authorization =
          'Bearer ' + authStore.accessToken
      } else {
        delete configuration.headers.Authorization
      }
      return configuration
    }
  )
  const createAxiosResponseInterceptor = () => {
    const interceptor = axiosAuthenticated.interceptors.response.use(
      response => response,
      error => {
        if (error.response.status === 401) {
          axiosAuthenticated.interceptors.response.eject(interceptor)
          return authStore.refreshAccessToken()
            .then(() => axiosAuthenticated)
            .catch((error) => Promise.reject(error))
            .finally(createAxiosResponseInterceptor)
        } else if (error.response.status === 420) {
          router.replace({ name: 'agreement' })
          return Promise.reject(error.response.data.message)
        }
        return Promise.reject(error)
      }
    )
  }

  
  app.config.globalProperties.$axiosUnauthenticated = axiosUnauthenticated;
  app.config.globalProperties.$axiosAuthenticated = axiosAuthenticated;
  createAxiosResponseInterceptor()

});

export { axiosUnauthenticated, axiosAuthenticated };
