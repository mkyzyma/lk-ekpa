import { date } from 'quasar';

const dateFormat = (value: string): string => date.formatDate(value, 'DD.MM.YYYY')
const getYears = (dateString: string) => {
  const today : Date = new Date()
  const dateFromParams : Date = new Date(dateString.split('.').join('/').replace(/(\d+[/])(\d+[/])/, '$2$1'))
  let years : number = today.getFullYear() - dateFromParams.getFullYear()
  const month : number = today.getMonth() - dateFromParams.getMonth()
  return (month < 0 || (month === 0 && today.getDate() < dateFromParams.getDate())) ? years-- : years
}

export { dateFormat, getYears }