import { useState } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import Avatar from '../components/Avatar'
import DealTable from '../components/DealTable'
import { groupByRep } from '../utils/parseData'
import { formatDateLabel } from '../utils/dateUtils'

const ALL_STAGES = [
  { key: 'all',               label: 'All Deals' },
  { key: 'win',               label: 'Win' },
  { key: 'contract signed',   label: 'Contract Signed' },
  { key: 'negotiate & close', label: 'Negotiate & Close' },
  { key: 'propose',           label: 'Propose' },
  { key: 'qualification',     label: 'Qualification' },
  { key: 'discover',          label: 'Discover' },
  { key: 'loss',              label: 'Loss' },
]

export default function RepDetail({ data }) {
  const { name } = useParams()
  const navigate = useNavigate()
  const [activeStage, setActiveStage] = useState('all')

  const repName = decodeURIComponent(name)

  if (!data) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center gap-4 px-4">
        <p className="text-slate-500">No data loaded. Please go back and upload a file.</p>
        <button onClick={() => navigate('/')} className="text-blue-600 text-sm font-medium hover:underline">
          ← Back to Dashboard
        </button>
      </div>
    )
  }

  const byRep = groupByRep(data.rows)
  const deals = byRep[repName] || []

  const allDates = deals.map(d => d.createdDate).filter(Boolean).sort((a, b) => a - b)
  const weekLabel = allDates.length
    ? `${formatDateLabel(allDates[0])} – ${formatDateLabel(allDates[allDates.length - 1])}`
    : 'this period'

  const presentStages = new Set(deals.map(d => d.stage.toLowerCase()))
  const visibleTabs = ALL_STAGES.filter(s => s.key === 'all' || presentStages.has(s.key))

  const filtered = activeStage === 'all'
    ? deals
    : deals.filter(d => d.stage.toLowerCase() === activeStage)

  const wins = deals.filter(d => d.stage.toLowerCase() === 'win').length
  const contracts = deals.filter(d => d.stage.toLowerCase() === 'contract signed').length
  const losses = deals.filter(d => d.stage.toLowerCase() === 'loss').length

  return (
    <div className="min-h-screen px-4 py-8 max-w-7xl mx-auto">
      {/* Back button */}
      <button
        onClick={() => navigate('/')}
        className="inline-flex items-center gap-1.5 text-sm text-slate-500 hover:text-slate-800 transition-colors mb-6 group"
      >
        <svg xmlns="http://www.w3.org/2000/svg" className="w-4 h-4 group-hover:-translate-x-0.5 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
          <path strokeLinecap="round" strokeLinejoin="round" d="M15 19l-7-7 7-7" />
        </svg>
        Back to Team
      </button>

      {/* Rep header */}
      <div className="bg-white rounded-xl border border-slate-200 p-6 mb-6 shadow-sm">
        <div className="flex flex-col sm:flex-row sm:items-center gap-4">
          <Avatar name={repName} size="lg" />
          <div className="flex-1">
            <h1 className="text-xl font-bold text-slate-900">{repName}</h1>
            <p className="text-sm text-slate-400 mt-0.5">Week of {weekLabel}</p>
          </div>
          <div className="flex gap-6 sm:gap-8">
            <StatPill label="Deals" value={deals.length} color="text-slate-800" />
            <StatPill label="Wins" value={wins} color="text-emerald-600" />
            <StatPill label="Contracts" value={contracts} color="text-purple-600" />
            <StatPill label="Losses" value={losses} color="text-red-500" />
          </div>
        </div>
      </div>

      {/* Stage filter tabs */}
      {deals.length > 0 && (
        <div className="flex flex-wrap gap-2 mb-4">
          {visibleTabs.map(tab => (
            <button
              key={tab.key}
              onClick={() => setActiveStage(tab.key)}
              className={`px-3.5 py-1.5 rounded-full text-xs font-medium transition-colors border
                ${activeStage === tab.key
                  ? 'bg-slate-900 text-white border-slate-900'
                  : 'bg-white text-slate-600 border-slate-200 hover:border-slate-300 hover:bg-slate-50'
                }`}
            >
              {tab.label}
              {tab.key !== 'all' && (
                <span className={`ml-1.5 ${activeStage === tab.key ? 'text-slate-300' : 'text-slate-400'}`}>
                  {deals.filter(d => d.stage.toLowerCase() === tab.key).length}
                </span>
              )}
              {tab.key === 'all' && (
                <span className={`ml-1.5 ${activeStage === tab.key ? 'text-slate-300' : 'text-slate-400'}`}>
                  {deals.length}
                </span>
              )}
            </button>
          ))}
        </div>
      )}

      {/* Deals table or empty state */}
      {deals.length === 0 ? (
        <div className="bg-white rounded-xl border border-slate-200 p-16 text-center shadow-sm">
          <div className="w-12 h-12 rounded-full bg-slate-100 flex items-center justify-center mx-auto mb-3">
            <svg xmlns="http://www.w3.org/2000/svg" className="w-5 h-5 text-slate-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M20.25 7.5l-.625 10.632a2.25 2.25 0 01-2.247 2.118H6.622a2.25 2.25 0 01-2.247-2.118L3.75 7.5M10 11.25h4M3.375 7.5h17.25c.621 0 1.125-.504 1.125-1.125v-1.5c0-.621-.504-1.125-1.125-1.125H3.375c-.621 0-1.125.504-1.125 1.125v1.5c0 .621.504 1.125 1.125 1.125z" />
            </svg>
          </div>
          <p className="font-medium text-slate-600 text-sm">No deals this week</p>
          <p className="text-slate-400 text-xs mt-1">{repName} has no pipeline activity for {weekLabel}</p>
        </div>
      ) : (
        <DealTable deals={filtered} />
      )}
    </div>
  )
}

function StatPill({ label, value, color }) {
  return (
    <div className="text-center min-w-[44px]">
      <p className={`text-2xl font-bold ${color}`}>{value}</p>
      <p className="text-xs text-slate-400">{label}</p>
    </div>
  )
}
