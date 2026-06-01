import { date, Notify } from 'quasar'
function declension (forms, val) {
  const cases = [2, 0, 1, 1, 1, 2]
  return forms[(val % 100 > 4 && val % 100 < 20) ? 2 : cases[(val % 10 < 5) ? val % 10 : 5]]
}
export function formatMoneyWithSpace (value) {
  return `${(1.0 * value).toFixed(2).replace(/\d(?=(\d{3})+\.)/g, '$& ')} ₽`
}


    // formatMoney: (value) => {
    //   return `${(1.0 * value).toFixed(2).replace(/\d(?=(\d{3})+\.)/g, '$& ')} ₽`
    // },

    // formatMoneyWithOutPeny: (value) => {
    //   return `${(1.0 * value).toFixed(2).replace(/\d(?=(\d{3})+\.)/g, '$& ').slice(0, -3)} ₽`
    // },
    // monthToString: (value) => {
    //   const years = ~~(value / 12)
    //   const month = value - (years * 12)
    //   const yearsStr = years ? `${years} ${declension(['год', 'года', 'лет'], years)}` : ''
    //   const monthStr = month ? `${month} ${declension(['месяц', 'месяца', 'месяцев'], month)}` : ''
    //   return `${yearsStr} ${monthStr}`
    // },
    // getAge: (dateString) => {
    //   const today = new Date()
    //   const birthDate = new Date(dateString)
    //   let age = today.getFullYear() - birthDate.getFullYear()
    //   const m = today.getMonth() - birthDate.getMonth()
    //   if (m < 0 || (m === 0 && today.getDate() < birthDate.getDate())) {
    //     age--
    //   }
    //   return age
    // },
    // formatDate: (value) => date.formatDate(value, 'DD.MM.YYYY'),
    // daysBetweenNow: (value) => date.getDateDiff(value, new Date(), 'days'),
    // handleAxiosError: (error) => {
    //   if (error.response && error.response.data && error.response.data.message) {
    //     Notify.create({ message: error.response.data.message })
    //   } else {
    //     Notify.create({ message: error.message })
    //   }
    // }