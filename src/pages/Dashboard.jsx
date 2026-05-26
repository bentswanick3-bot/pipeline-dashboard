import { useRef } from 'react'
import FileUpload from '../components/FileUpload'
import MetricCard from '../components/MetricCard'
import RepCard from '../components/RepCard'
import PodCard from '../components/PodCard'
import { formatDateLabel, getCurrentPeriodRange, PODS, SOLO_REPS } from '../utils/dateUtils'
import { parseFile, filterCurrentPeriod, filterByReps, groupByRep, computeMetrics } from '../utils/parseData'

export default function Dashboard({ data, onDataLoad }) {
  const fileInputRef = useRef(null)

  async function handleFile(file) {
    try {
      const rows = await parseFile(file)
      const filtered = filterCurrentPeriod(filterByReps(rows))
      onDataLoad({ rows: filtered, fileName: file.name })
    } catch (err) {
      console.error(err)
      alert('Failed to parse file. Please check the format and try again.')
    }
  }

  const { start, end } = getCurrentPeriodRange()
  const periodLabel = `${formatDateLabel(start)} – ${formatDateLabel(end)}`

  if (!data) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center px-4">
        <div className="w-full max-w-lg">
          <div className="text-center mb-8">
            <div className="inline-flex items-center justify-center w-12 h-12 rounded-xl bg-blue-600 mb-4">
              <svg xmlns="http://www.w3.org/2000/svg" className="w-6 h-6 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M3 13.125C3 12.504 3.504 12 4.125 12h2.25c.621 0 1.125.504 1.125 1.125v6.75C7.5 20.496 6.996 21 6.375 21h-2.25A1.125 1.125 0 013 19.875v-6.75zM9.75 8.625c0-.621.504-1.125 1.125-1.125h2.25c.621 0 1.125.504 1.125 1.125v11.25c0 .621-.504 1.125-1.125 1.125h-2.25a1.125 1.125 0 01-1.125-1.125V8.625zM16.5 4.125c0-.621.504-1.125 1.125-1.125h2.25C20.496 3 21 3.504 21 4.125v15.75c0 .621-.504 1.125-1.125 1.125h-2.25a1.125 1.125 0 01-1.125-1.125V4.125z" />
              </svg>
            </div>
            <h1 className="text-2xl font-bold text-slate-900">Pipeline Dashboard</h1>
            <p className="text-slate-500 text-sm mt-1">Upload your pipeline export to get started</p>
          </div>
          <FileUpload onFile={handleFile} />
          <p className="text-center text-xs text-slate-400 mt-4">
            Showing deals from <span className="font-medium">{periodLabel}</span>
          </p>
        </div>
      </div>
    )
  }

  const { rows, fileName } = data
  const metrics = computeMetrics(rows)
  const byRep = groupByRep(rows)

  return (
    <div className="min-h-screen px-4 py-8 max-w-7xl mx-auto">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-8">
        <div>
          <div className="flex items-center gap-2.5 mb-1">
            <div className="w-8 h-8 rounded-lg bg-blue-600 flex items-center justify-center">
              <svg xmlns="http://www.w3.org/2000/svg" className="w-4 h-4 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M3 13.125C3 12.504 3.504 12 4.125 12h2.25c.621 0 1.125.504 1.125 1.125v6.75C7.5 20.496 6.996 21 6.375 21h-2.25A1.125 1.125 0 013 19.875v-6.75zM9.75 8.625c0-.621.504-1.125 1.125-1.125h2.25c.621 0 1.125.504 1.125 1.125v11.25c0 .621-.504 1.125-1.125 1.125h-2.25a1.125 1.125 0 01-1.125-1.125V8.625zM16.5 4.125c0-.621.504-1.125 1.125-1.125h2.25C20.496 3 21 3.504 21 4.125v15.75c0 .621-.504 1.125-1.125 1.125h-2.25a1.125 1.125 0 01-1.125-1.125V4.125z" />
              </svg>
            </div>
            <h1 className="text-xl font-bold text-slate-900">Pipeline Dashboard</h1>
          </div>
          <p className="text-sm text-slate-400">
            <span className="font-medium text-slate-600">{periodLabel}</span>
          </p>
        </div>
        <button
          onClick={() => fileInputRef.current?.click()}
          className="inline-flex items-center gap-2 px-4 py-2 text-sm font-medium text-slate-600 bg-white border border-slate-200 rounded-lg hover:border-slate-300 hover:bg-slate-50 transition-colors shadow-sm"
        >
          <svg xmlns="http://www.w3.org/2000/svg" className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M3 16.5v2.25A2.25 2.25 0 005.25 21h13.5A2.25 2.25 0 0021 18.75V16.5m-13.5-9L12 3m0 0l4.5 4.5M12 3v13.5" />
          </svg>
          {fileName ? 'Replace file' : 'Upload file'}
          <input
            ref={fileInputRef}
            type="file"
            accept=".xlsx,.xls,.csv"
            className="hidden"
            onChange={e => { if (e.target.files[0]) handleFile(e.target.files[0]) }}
          />
        </button>
      </div>

      {/* Metric cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        <MetricCard label="New Opps Created"  value={metrics.totalOpps}      accent="blue" />
        <MetricCard label="Wins"              value={metrics.wins}           accent="green" />
        <MetricCard label="Contracts Signed"  value={metrics.contractSigned} accent="purple" />
        <MetricCard label="Losses"            value={metrics.losses}         accent="red" />
      </div>

      {/* Team overview */}
      <div className="mb-3">
        <h2 className="text-sm font-semibold text-slate-500 uppercase tracking-wide">Team Overview</h2>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-2 gap-4">
        {PODS.map(pod => (
          <PodCard key={pod.id} pod={pod} dealsByRep={byRep} />
        ))}
        {SOLO_REPS.map(rep => (
          <RepCard key={rep} name={rep} deals={byRep[rep] || []} />
        ))}
      </div>
    </div>
  )
}
