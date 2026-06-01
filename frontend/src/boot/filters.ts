import { date } from 'quasar'
import { boot } from 'quasar/wrappers'

function declension (forms, val) {
  const cases = [2, 0, 1, 1, 1, 2]
  return forms[(val % 100 > 4 && val % 100 < 20) ? 2 : cases[(val % 10 < 5) ? val % 10 : 5]]
}

export default boot(async ( { app } ) => {
  app.config.globalProperties.$filters = {
    dateFormat: (value: string) => date.formatDate(value, 'DD.MM.YYYY'),
    formatMoney: (value: number) => `${(1.0 * value).toFixed(2).replace(/\d(?=(\d{3})+\.)/g, '$& ')} ₽`,
    formatMoneyWithOutPeny: (value: number) => {
      return `${(1.0 * value).toFixed(2).replace(/\d(?=(\d{3})+\.)/g, '$& ').slice(0, -3)} ₽`
    },
    monthToString: (value: number) => {
      const years = ~~(value / 12)
      const month = value - (years * 12)
      const yearsStr = years ? `${years} ${declension(['год', 'года', 'лет'], years)}` : ''
      const monthStr = month ? `${month} ${declension(['месяц', 'месяца', 'месяцев'], month)}` : ''
      return `${yearsStr} ${monthStr}`
    },
  }
})