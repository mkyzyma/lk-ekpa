function isoDateToYYYYMMDD (isoDate) {
  const date = new Date(isoDate)
  const d = date.getDate()
  const m = date.getMonth() + 1
  const y = date.getFullYear()
  return '' + y + '-' + (m <= 9 ? '0' + m : m) + '-' + (d <= 9 ? '0' + d : d)
}

function isoDateToIdLoanDate (isoDate) {
  const date = new Date(isoDate)
  const d = date.getDate()
  const m = date.getMonth() + 1
  const y = date.getFullYear() % 100
  return '' + (d <= 9 ? '0' + d : d) + '' + (m <= 9 ? '0' + m : m) + '' + y
}

function isoDateToDate (isoDate) {
  return new Date(isoDate)
}

function monthDiff (d1, d2) {
  let months
  months = (d2.getFullYear() - d1.getFullYear()) * 12
  months -= d1.getMonth() + 1
  months += d2.getMonth()
  return months <= 0 ? 0 : months
}

export { isoDateToYYYYMMDD, isoDateToDate, isoDateToIdLoanDate, monthDiff }