export const REPS = [
  'Cate Steigerwald',
  'Carmel Gonen',
  'Cole Rogers',
  'Julia Kubie',
  'Shannon Mckenna',
  'Sarah Hoffman',
]

/**
 * Parse a date string in M/D/YYYY, M/D/YY, or ISO formats.
 * Returns a Date object or null if unparseable.
 */
export function parseDate(raw) {
  if (!raw) return null
  if (raw instanceof Date) return raw

  const s = String(raw).trim()

  // M/D/YYYY or M/D/YY
  const mdyMatch = s.match(/^(\d{1,2})\/(\d{1,2})\/(\d{2,4})$/)
  if (mdyMatch) {
    let [, m, d, y] = mdyMatch
    if (y.length === 2) y = '20' + y
    return new Date(parseInt(y), parseInt(m) - 1, parseInt(d))
  }

  // Numeric serial (Excel date serial)
  if (/^\d+(\.\d+)?$/.test(s)) {
    const serial = parseFloat(s)
    // Excel epoch: Jan 1 1900 = serial 1 (with the 1900 leap year bug)
    const date = new Date(Date.UTC(1899, 11, 30) + serial * 86400000)
    return date
  }

  // ISO or other parseable
  const d = new Date(s)
  return isNaN(d.getTime()) ? null : d
}

/**
 * Return the Monday and Sunday of the week containing `date`.
 */
export function getWeekRange(date) {
  const d = new Date(date)
  const day = d.getDay() // 0 Sun … 6 Sat
  const diffToMon = (day === 0 ? -6 : 1 - day)
  const monday = new Date(d)
  monday.setDate(d.getDate() + diffToMon)
  monday.setHours(0, 0, 0, 0)
  const sunday = new Date(monday)
  sunday.setDate(monday.getDate() + 6)
  sunday.setHours(23, 59, 59, 999)
  return { monday, sunday }
}

/**
 * Return Monday–Sunday range for the last 7 calendar days from today.
 * "Last 7 days" = today and the 6 days before today.
 */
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
