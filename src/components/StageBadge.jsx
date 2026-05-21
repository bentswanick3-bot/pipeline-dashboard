const STAGE_STYLES = {
  'win':               'bg-emerald-100 text-emerald-800 border border-emerald-200',
  'loss':              'bg-red-100 text-red-700 border border-red-200',
  'contract signed':   'bg-purple-100 text-purple-800 border border-purple-200',
  'negotiate & close': 'bg-amber-100 text-amber-800 border border-amber-200',
  'propose':           'bg-blue-100 text-blue-800 border border-blue-200',
  'qualification':     'bg-slate-100 text-slate-600 border border-slate-200',
  'discover':          'bg-slate-100 text-slate-600 border border-slate-200',
}

export default function StageBadge({ stage }) {
  const key = (stage || '').toLowerCase()
  const cls = STAGE_STYLES[key] || 'bg-gray-100 text-gray-600 border border-gray-200'
  return (
    <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium whitespace-nowrap ${cls}`}>
      {stage || '—'}
    </span>
  )
}
