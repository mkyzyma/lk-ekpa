import { Notify } from 'quasar';

export default (error: any) => {
  if (error.response && error.response.data && error.response.data.message) {
    Notify.create({
      message: error.response.data.message,
      color: 'red-8'
    })
  } else {
    Notify.create({
      message: error.message,
      color: 'red-8'
    })
  }
}