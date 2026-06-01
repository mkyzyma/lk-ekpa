function getWeekDay (date) {
  const days = ['ВС', 'ПН', 'ВТ', 'СР', 'ЧТ', 'ПТ', 'СБ']
  return days[date.getDay()]
}

function plusMounth (date) {
  const cloneDate = new Date(date)
  return new Date(cloneDate.setMonth(cloneDate.getMonth() + 1))
}

function plusMounthGrace (date) {
  let cloneDate = new Date(date.setMonth(date.getMonth() + 1))
  if (getWeekDay(cloneDate) === 'ВС') {
    cloneDate = plusDay(cloneDate)
  }
  return new Date(cloneDate)
}

function minusMounth (date) {
  const cloneDate = new Date(date)
  return new Date(cloneDate.setMonth(cloneDate.getMonth() - 1))
}

function plusDay (date) {
  return new Date(date.setDate(date.getDate() + 1))
}

function dateFormat (date) {
  const d = date.getDate()
  const m = date.getMonth() + 1
  const y = date.getFullYear()
  return '' + (d <= 9 ? '0' + d : d) + '.' + (m <= 9 ? '0' + m : m) + '.' + y
}

function stringToDate (dateString) {
  const arr = dateString.split('.')
  const stringForDate = arr[2] + '-' + arr[1] + '-' + arr[0]
  return stringForDate
}

function getLastDayOfMonth (year, month) {
  const date = new Date(year, month + 1, 0)
  return date.getDate()
}

function getDifDay (nextDate, prevDate) {
  return Math.ceil(Math.abs(nextDate.getTime() - prevDate.getTime()) / (1000 * 3600 * 24))
}

export { getWeekDay, plusMounth, minusMounth, plusDay, dateFormat, stringToDate, getLastDayOfMonth, getDifDay, plusMounthGrace }