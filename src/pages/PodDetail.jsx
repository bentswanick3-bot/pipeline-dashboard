import { useState } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import Avatar from '../components/Avatar'
import DealTable from '../components/DealTable'
import StageBadge from '../components/StageBadge'
import { groupByRep } from '../utils/parseData'
import { formatDateLabel, getCurrentPeriodRange, PODS } from '../utils/dateUtils'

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

export default function PodDetail({ data }) {
  const { podId } = useParams()
  const navigate = useNavigate()
  const [activeStage, setActiveStage] = useState('all')
  const [activeRep, setActiveRep] = useState('all')

  const pod = PODS.find(p => p.id === podId)

  if (!data || !pod) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center gap-4 px-4">
        <p className="text-slate-500">No data loaded.</p>
        <button onClick={() => navigate('/')} className="text-blue-600 text-sm font-medium hover:underline">
          ← Back to Dashboard
        </button>
      </div>
    )
  }

  const byRep = groupByRep(data.rows)
  const allDeals = pod.reps.flatMap(r => byRep[r] || [])

  const { start, end } = getCurrentPeriodRange()
  const periodLabel = `${formatDateLabel(start)} – ${formatDateLabel(end)}`

  const wins      = allDeals.filter(d => d.stage.toLowerCase() === 'win').length
  const contracts = allDeals.filter(d => d.stage.toLowerCase() === 'contract signed').length
  const losses    = allDeals.filter(d => d.stage.toLowerCase() === 'loss').length

  const presentStages = new Set(allDeals.map(d => d.stage.toLowerCase()))
  const visibleStageTabs = ALL_STAGES.filter(s => s.key === 'all' || presentStages.has(s.key))

  const filtered = allDeals
    .filter(d => activeRep === 'all' || d.owner.toLowerCase() === activeRep.toLowerCase())
    .filter(d => activeStage === 'all' || d.stage.toLowerCase() === activeStage)

  return (
    <div className="min-h-screen px-4 py-8 max-w-7xl mx-auto">
      <button
        onClick={() => navigate('/')}
        className="inline-flex items-center gap-1.5 text-sm text-slate-500 hover:text-slate-800 transition-colors mb-6 group"
      >
        <svg xmlns="http://www.w3.org/2000/svg" className="w-4 h-4 group-hover:-translate-x-0.5 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
          <path strokeLinecap="round" strokeLinejoin="round" d="M15 19l-7-7 7-7" />
        </svg>
        Back to Team
      </button>

      {/* Pod header */}
      <div className="bg-white rounded-xl border border-slate-200 p-6 mb-6 shadow-sm">
        <div className="flex flex-col sm:flex-row sm:items-center gap-4">
          <div className="flex -space-x-3">
            {pod.reps.map(rep => <Avatar key={rep} name={rep} size="lg" />)}
          </div>
          <div className="flex-1">
            <h1 className="text-xl font-bold text-slate-900">{pod.name}</h1>
            <p className="text-sm text-slate-400 mt-0.5">{periodLabel}</p>
          </div>
          <div className="flex gap-6 sm:gap-8">
            <StatPill label="Deals"     value={allDeals.length} color="text-slate-800" />
            <StatPill label="Wins"      value={wins}            color="text-emerald-600" />
            <StatPill label="Contracts" value={contracts}       color="text-purple-600" />
            <StatPill label="Losses"    value={losses}          color="text-red-500" />
          </div>
        </div>
      </div>

      {/* Rep filter */}
      {allDeals.length > 0 && (
        <div className="flex flex-wrap gap-2 mb-3">
          <button
            onClick={() => setActiveRep('all')}
            className={`px-3.5 py-1.5 rounded-full text-xs font-medium transition-colors border
              ${activeRep === 'all' ? 'bg-slate-900 text-white border-slate-900' : 'bg-white text-slate-600 border-slate-200 hover:border-slate-300'}`}
          >
            Both reps <span className={`ml-1 ${activeRep === 'all' ? 'text-slate-300' : 'text-slate-400'}`}>{allDeals.length}</span>
          </button>
          {pod.reps.map(rep => {
            const count = (byRep[rep] || []).length
            return (
              <button
                key={rep}
                onClick={() => setActiveRep(rep)}
                className={`px-3.5 py-1.5 rounded-full text-xs font-medium transition-colors border
                  ${activeRep === rep ? 'bg-slate-900 text-white border-slate-900' : 'bg-white text-slate-600 border-slate-200 hover:border-slate-300'}`}
              >
                {rep.split(' ')[0]} <span className={`ml-1 ${activeRep === rep ? 'text-slate-300' : 'text-slate-400'}`}>{count}</span>
              </button>
            )
          })}
        </div>
      )}

      {/* Stage filter */}
      {allDeals.length > 0 && (
        <div className="flex flex-wrap gap-2 mb-4">
          {visibleStageTabs.map(tab => {
            const count = tab.key === 'all'
              ? allDeals.filter(d => activeRep === 'all' || d.owner.toLowerCase() === activeRep.toLowerCase()).length
              : allDeals.filter(d => (activeRep === 'all' || d.owner.toLowerCase() === activeRep.toLowerCase()) && d.stage.toLowerCase() === tab.key).length
            return (
              <button
                key={tab.key}
                onClick={() => setActiveStage(tab.key)}
                className={`px-3.5 py-1.5 rounded-full text-xs font-medium transition-colors border
                  ${activeStage === tab.key ? 'bg-blue-600 text-white border-blue-600' : 'bg-white text-slate-600 border-slate-200 hover:border-slate-300'}`}
              >
                {tab.label} <span className={`ml-1 ${activeStage === tab.key ? 'text-blue-200' : 'text-slate-400'}`}>{count}</span>
              </button>
            )
          })}
        </div>
      )}

      {allDeals.length === 0 ? (
        <div className="bg-white rounded-xl border border-slate-200 p-16 text-center shadow-sm">
          <p className="font-medium text-slate-600 text-sm">No deals this period</p>
          <p className="text-slate-400 text-xs mt-1">{pod.name} has no pipeline activity for {periodLabel}</p>
        </div>
      ) : (
        <DealTable deals={filtered} showOwner />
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
