export const REPS = [
  'Cate Steigerwald',
  'Carmel Gonen',
  'Cole Rogers',
  'Julia Kubie',
  'Shannon Mckenna',
  'Sarah Hoffman',
]

export const PODS = [
  { id: 'cate-carmel', name: 'Cate & Carmel', reps: ['Cate Steigerwald', 'Carmel Gonen'] },
  { id: 'sarah-cole',  name: 'Sarah & Cole',  reps: ['Sarah Hoffman', 'Cole Rogers'] },
]

export const SOLO_REPS = ['Julia Kubie', 'Shannon Mckenna']

export function parseDate(raw) {
  if (!raw) return null
  if (raw instanceof Date) return raw

  const s = String(raw).trim()

  const mdyMatch = s.match(/^(\d{1,2})\/(\d{1,2})\/(\d{2,4})$/)
  if (mdyMatch) {
    let [, m, d, y] = mdyMatch
    if (y.length === 2) y = '20' + y
    return new Date(parseInt(y), parseInt(m) - 1, parseInt(d))
  }

  if (/^\d+(\.\d+)?$/.test(s)) {
    const serial = parseFloat(s)
    const date = new Date(Date.UTC(1899, 11, 30) + serial * 86400000)
    return date
  }

  const d = new Date(s)
  return isNaN(d.getTime()) ? null : d
}

export function getWeekRange(date) {
  const d = new Date(date)
  const day = d.getDay()
  const diffToMon = (day === 0 ? -6 : 1 - day)
  const monday = new Date(d)
  monday.setDate(d.getDate() + diffToMon)
  monday.setHours(0, 0, 0, 0)
  const sunday = new Date(monday)
  sunday.setDate(monday.getDate() + 6)
  sunday.setHours(23, 59, 59, 999)
  return { monday, sunday }
}

// Monday of the previous week through end of today.
// e.g. today = Mon May 26 → start = Mon May 19, end = May 26 23:59
// e.g. today = Wed May 28 → start = Mon May 19, end = May 28 23:59
export function getCurrentPeriodRange(referenceDate = new Date()) {
  const d = new Date(referenceDate)
  const day = d.getDay()
  const diffToMon = day === 0 ? -6 : 1 - day
  const thisMonday = new Date(d)
  thisMonday.setDate(d.getDate() + diffToMon)
  thisMonday.setHours(0, 0, 0, 0)
  const prevMonday = new Date(thisMonday)
  prevMonday.setDate(thisMonday.getDate() - 7)
  const end = new Date(d)
  end.setHours(23, 59, 59, 999)
  return { start: prevMonday, end }
}

export function getLast7DaysRange(referenceDate = new Date()) {
  const end = new Date(referenceDate)
  end.setHours(23, 59, 59, 999)
  const start = new Date(referenceDate)
  start.setDate(start.getDate() - 6)
  start.setHours(0, 0, 0, 0)
  return { start, end }
}

export function formatDateLabel(date) {
  return date.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })
}

export function formatShortDate(date) {
  if (!date) return '—'
  return date.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })
}
