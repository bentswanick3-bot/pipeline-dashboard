export default function MetricCard({ label, value, accent }) {
  const accentMap = {
    green:  { num: 'text-emerald-600', bar: 'bg-emerald-500' },
    red:    { num: 'text-red-500',     bar: 'bg-red-400' },
    purple: { num: 'text-purple-600',  bar: 'bg-purple-500' },
    blue:   { num: 'text-blue-600',    bar: 'bg-blue-500' },
    default:{ num: 'text-slate-800',   bar: 'bg-slate-400' },
  }
  const { num, bar } = accentMap[accent] || accentMap.default

  return (
    <div className="bg-white rounded-xl border border-slate-200 p-5 flex flex-col gap-1 shadow-sm">
      <div className={`w-8 h-1 rounded-full mb-2 ${bar}`} />
      <span className={`text-3xl font-bold tracking-tight ${num}`}>{value}</span>
      <span className="text-sm text-slate-500 font-medium">{label}</span>
    </div>
  )
}
