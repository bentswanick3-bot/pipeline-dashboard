import StageBadge from './StageBadge'
import { formatShortDate } from '../utils/dateUtils'

const COLUMNS = [
  { key: 'account',     label: 'Account' },
  { key: 'oppName',     label: 'Opportunity' },
  { key: 'stage',       label: 'Stage' },
  { key: 'createdDate', label: 'Created' },
  { key: 'closeDate',   label: 'Close Date' },
  { key: 'dealId',      label: 'Deal ID' },
  { key: 'nextStep',    label: 'Next Step' },
]

export default function DealTable({ deals, showOwner = false }) {
  if (!deals.length) {
    return (
      <div className="bg-white rounded-xl border border-slate-200 p-12 text-center">
        <p className="text-slate-400 text-sm">No deals match this filter.</p>
      </div>
    )
  }

  return (
    <div className="bg-white rounded-xl border border-slate-200 overflow-hidden shadow-sm">
      <div className="overflow-x-auto">
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b border-slate-100 bg-slate-50">
              {showOwner && (
                <th className="px-4 py-3 text-left text-xs font-semibold text-slate-500 uppercase tracking-wide whitespace-nowrap">Rep</th>
              )}
              {COLUMNS.map(col => (
                <th
                  key={col.key}
                  className="px-4 py-3 text-left text-xs font-semibold text-slate-500 uppercase tracking-wide whitespace-nowrap"
                >
                  {col.label}
                </th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {deals.map((deal, i) => (
              <tr key={deal.id ?? i} className="hover:bg-slate-50 transition-colors">
                {showOwner && (
                  <td className="px-4 py-3 text-slate-500 text-xs whitespace-nowrap">{deal.owner.split(' ')[0]}</td>
                )}
                <td className="px-4 py-3 font-medium text-slate-900 max-w-[160px] truncate" title={deal.account}>
                  {deal.account || '—'}
                </td>
                <td className="px-4 py-3 text-slate-700 min-w-[200px]">
                  {deal.oppName || '—'}
                </td>
                <td className="px-4 py-3 whitespace-nowrap">
                  <StageBadge stage={deal.stage} />
                </td>
                <td className="px-4 py-3 text-slate-500 whitespace-nowrap">
                  {formatShortDate(deal.createdDate)}
                </td>
                <td className="px-4 py-3 text-slate-500 whitespace-nowrap">
                  {formatShortDate(deal.closeDate)}
                </td>
                <td className="px-4 py-3 text-slate-400 font-mono text-xs whitespace-nowrap">
                  {deal.dealId || '—'}
                </td>
                <td className="px-4 py-3 text-slate-600 min-w-[220px]">
                  {deal.nextStep || '—'}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}
