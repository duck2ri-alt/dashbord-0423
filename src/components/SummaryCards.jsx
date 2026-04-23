const CARDS = [
  {
    key: 'total',
    label: '오늘 전체',
    gradient: 'from-indigo-600/40 to-indigo-900/60',
    border: 'border-indigo-500/20',
    valueColor: 'text-indigo-100',
    labelColor: 'text-indigo-300/70',
    icon: (
      <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
      </svg>
    ),
    iconBg: 'bg-indigo-500/20 text-indigo-300',
  },
  {
    key: 'requested',
    label: '요청됨',
    gradient: 'from-slate-600/30 to-slate-900/50',
    border: 'border-slate-500/20',
    valueColor: 'text-slate-100',
    labelColor: 'text-slate-400/70',
    icon: (
      <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
      </svg>
    ),
    iconBg: 'bg-slate-500/20 text-slate-300',
  },
  {
    key: 'in_progress',
    label: '진행중',
    gradient: 'from-blue-600/30 to-blue-900/50',
    border: 'border-blue-500/20',
    valueColor: 'text-blue-100',
    labelColor: 'text-blue-300/70',
    icon: (
      <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
      </svg>
    ),
    iconBg: 'bg-blue-500/20 text-blue-300',
  },
  {
    key: 'completed',
    label: '완료',
    gradient: 'from-emerald-600/30 to-emerald-900/50',
    border: 'border-emerald-500/20',
    valueColor: 'text-emerald-100',
    labelColor: 'text-emerald-300/70',
    icon: (
      <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
      </svg>
    ),
    iconBg: 'bg-emerald-500/20 text-emerald-300',
  },
  {
    key: 'upcoming24h',
    label: '24h 이내',
    gradient: 'from-amber-600/30 to-amber-900/50',
    border: 'border-amber-500/20',
    valueColor: 'text-amber-100',
    labelColor: 'text-amber-300/70',
    icon: (
      <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M13 10V3L4 14h7v7l9-11h-7z" />
      </svg>
    ),
    iconBg: 'bg-amber-500/20 text-amber-300',
  },
]

export default function SummaryCards({ stats }) {
  return (
    <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3">
      {CARDS.map(({ key, label, gradient, border, valueColor, labelColor, icon, iconBg }) => (
        <div
          key={key}
          className={`relative rounded-xl border ${border} bg-gradient-to-br ${gradient} p-4 overflow-hidden`}
        >
          <div className="flex items-start justify-between">
            <div>
              <p className={`text-xs font-medium ${labelColor} mb-2`}>{label}</p>
              <p className={`text-3xl font-bold ${valueColor} leading-none`}>{stats[key] ?? 0}</p>
              <p className={`text-xs ${labelColor} mt-1`}>건</p>
            </div>
            <div className={`w-9 h-9 rounded-lg ${iconBg} flex items-center justify-center flex-shrink-0`}>
              {icon}
            </div>
          </div>
        </div>
      ))}
    </div>
  )
}
