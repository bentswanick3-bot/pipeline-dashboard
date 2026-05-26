import * as XLSX from 'xlsx'
import { parseDate, getCurrentPeriodRange, REPS } from './dateUtils'

const COL_MAP = {
  owner: ['opportunity owner', 'owner', 'rep'],
  account: ['account name', 'account'],
  oppName: ['opportunity name', 'opportunity', 'opp name'],
  stage: ['stage'],
  createdDate: ['created date', 'created', 'createdate', 'create date'],
  dealId: ['deal id', 'dealid', 'deal_id', 'id'],
  contact: ['primary contact', 'contact'],
  closeDate: ['close date', 'close', 'closedate'],
  lastModified: ['last modified by', 'last modified'],
  nextStep: ['next step', 'nextstep', 'next steps'],
}

function findColumn(headers, candidates) {
  const lower = headers.map(h => String(h).toLowerCase().trim())
  for (const c of candidates) {
    const idx = lower.findIndex(h => h === c)
    if (idx !== -1) return headers[idx]
  }
  for (const c of candidates) {
    const idx = lower.findIndex(h => h.includes(c))
    if (idx !== -1) return headers[idx]
  }
  return null
}

function mapColumns(headers) {
  const map = {}
  for (const [key, candidates] of Object.entries(COL_MAP)) {
    map[key] = findColumn(headers, candidates)
  }
  return map
}

export function parseFile(file) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader()
    reader.onload = (e) => {
      try {
        const data = new Uint8Array(e.target.result)
        const workbook = XLSX.read(data, { type: 'array', cellDates: false })
        const sheet = workbook.Sheets[workbook.SheetNames[0]]
        const raw = XLSX.utils.sheet_to_json(sheet, { defval: '' })
        if (!raw.length) { resolve([]); return }

        const headers = Object.keys(raw[0])
        const colMap = mapColumns(headers)

        const rows = raw.map((row, i) => ({
          id: i,
          owner: colMap.owner ? String(row[colMap.owner] ?? '').trim() : '',
          account: colMap.account ? String(row[colMap.account] ?? '').trim() : '',
          oppName: colMap.oppName ? String(row[colMap.oppName] ?? '').trim() : '',
          stage: colMap.stage ? String(row[colMap.stage] ?? '').trim() : '',
          createdDate: colMap.createdDate ? parseDate(row[colMap.createdDate]) : null,
          dealId: colMap.dealId ? String(row[colMap.dealId] ?? '').trim() : '',
          contact: colMap.contact ? String(row[colMap.contact] ?? '').trim() : '',
          closeDate: colMap.closeDate ? parseDate(row[colMap.closeDate]) : null,
          lastModified: colMap.lastModified ? String(row[colMap.lastModified] ?? '').trim() : '',
          nextStep: colMap.nextStep ? String(row[colMap.nextStep] ?? '').trim() : '',
        }))

        resolve(rows)
      } catch (err) {
        reject(err)
      }
    }
    reader.onerror = reject
    reader.readAsArrayBuffer(file)
  })
}

export function filterCurrentPeriod(rows, referenceDate = new Date()) {
  const { start, end } = getCurrentPeriodRange(referenceDate)
  return rows.filter(row => {
    if (!row.createdDate) return false
    return row.createdDate >= start && row.createdDate <= end
  })
}

export function filterByReps(rows) {
  const repSet = new Set(REPS.map(r => r.toLowerCase()))
  return rows.filter(row => repSet.has(row.owner.toLowerCase()))
}

export function groupByRep(rows) {
  const groups = {}
  for (const rep of REPS) {
    groups[rep] = []
  }
  for (const row of rows) {
    const match = REPS.find(r => r.toLowerCase() === row.owner.toLowerCase())
    if (match) groups[match].push(row)
  }
  return groups
}

export function computeMetrics(rows) {
  return {
    totalOpps: rows.length,
    wins: rows.filter(r => r.stage.toLowerCase() === 'win').length,
    losses: rows.filter(r => r.stage.toLowerCase() === 'loss').length,
    contractSigned: rows.filter(r => r.stage.toLowerCase() === 'contract signed').length,
  }
}
