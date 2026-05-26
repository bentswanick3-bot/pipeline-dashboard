import { useNavigate } from 'react-router-dom'
import Avatar from './Avatar'

const STAGE_BAR_COLOR = {
  'win':               'bg-emerald-500',
  'loss':              'bg-red-400',
  'contract signed':   'bg-purple-500',
  'negotiate & close': 'bg-amber-400',
  'propose':           'bg-blue-400',
  'qualification':     'bg-slate-300',
  'discover':          'bg-slate-300',
}

export default function PodCard({ pod, dealsByRep }) {
  const navigate = useNavigate()
  const allDeals = pod.reps.flatMap(r => dealsByRep[r] || [])
  const wins      = allDeals.filter(d => d.stage.toLowerCase() === 'win').length
  const contracts = allDeals.filter(d => d.stage.toLowerCase() === 'contract signed').length
  const losses    = allDeals.filter(d => d.stage.toLowerCase() === 'loss').length

  return (
    <button
      onClick={() => navigate(`/pod/${pod.id}`)}
      className="bg-white rounded-xl border border-slate-200 p-5 text-left hover:border-slate-300 hover:shadow-md transition-all duration-150 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 group w-full"
    >
      <div className="flex items-center gap-3 mb-4">
        <div className="flex -space-x-2">
          {pod.reps.map(rep => <Avatar key={rep} name={rep} size="md" />)}
        </div>
        <div>
          <p className="font-semibold text-slate-900 text-sm leading-tight">{pod.name}</p>
          <p className="text-xs text-slate-400 mt-0.5">{allDeals.length} deal{allDeals.length !== 1 ? 's' : ''} · pod</p>
        </div>
        <div className="ml-auto text-slate-300 group-hover:text-slate-400 transition-colors">
          <svg xmlns="http://www.w3.org/2000/svg" className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
          </svg>
        </div>
      </div>

      <div className="grid grid-cols-3 gap-2">
        <Stat label="Wins"      value={wins}      color="text-emerald-600" />
        <Stat label="Contracts" value={contracts} color="text-purple-600" />
        <Stat label="Losses"    value={losses}    color="text-red-500" />
      </div>

      {allDeals.length > 0 && (
        <div className="mt-3 pt-3 border-t border-slate-100">
          <StageBar deals={allDeals} />
        </div>
      )}
    </button>
  )
}

function Stat({ label, value, color }) {
  return (
    <div className="text-center">
      <p className={`text-xl font-bold ${color}`}>{value}</p>
      <p className="text-xs text-slate-400">{label}</p>
    </div>
  )
}

function StageBar({ deals }) {
  const counts = {}
  for (const d of deals) {
    const k = d.stage.toLowerCase()
    counts[k] = (counts[k] || 0) + 1
  }
  const total = deals.length
  const segments = Object.entries(counts).map(([stage, count]) => ({
    stage, pct: (count / total) * 100,
    color: STAGE_BAR_COLOR[stage] || 'bg-slate-200',
  }))
  return (
    <div className="flex rounded-full overflow-hidden h-1.5 gap-px">
      {segments.map(s => (
        <div key={s.stage} className={`${s.color} h-full`} style={{ width: `${s.pct}%` }} />
      ))}
    </div>
  )
}
