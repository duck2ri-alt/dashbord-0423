const STATUS_OPTIONS = [
  { value: 'requested', label: '요청됨' },
  { value: 'in_progress', label: '진행중' },
  { value: 'completed', label: '완료' },
]

const STATUS_STYLE = {
  requested: 'bg-slate-500/15 text-slate-300 border-slate-500/30',
  in_progress: 'bg-blue-500/15 text-blue-300 border-blue-500/30',
  completed: 'bg-emerald-500/15 text-emerald-300 border-emerald-500/30',
}

function formatDate(iso) {
  return new Date(iso).toLocaleString('ko-KR', {
    month: 'numeric',
    day: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  })
}

function EmptyState() {
  return (
    <tr>
      <td colSpan={6} className="py-20 text-center">
        <div className="flex flex-col items-center gap-3">
          <svg className="w-14 h-14 text-gray-800" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
          </svg>
          <p className="text-gray-600 text-sm">해당 조건의 요청이 없습니다.</p>
        </div>
      </td>
    </tr>
  )
}

function LoadingState() {
  return Array.from({ length: 4 }).map((_, i) => (
    <tr key={i} className="border-b border-gray-800/50">
      {Array.from({ length: 6 }).map((_, j) => (
        <td key={j} className="px-4 py-3">
          <div className="h-4 bg-gray-800 rounded animate-pulse" style={{ width: `${60 + Math.random() * 30}%` }} />
        </td>
      ))}
    </tr>
  ))
}

export default function RequestTable({ requests, loading, onStatusChange, onPdfChange, onEdit, onDelete }) {
  return (
    <div className="bg-gray-900 border border-gray-800 rounded-xl overflow-hidden">
      <div className="px-5 py-3 border-b border-gray-800 flex items-center justify-between">
        <h2 className="text-sm font-medium text-gray-400">요청 목록</h2>
        <span className="text-xs text-gray-700 font-medium tabular-nums">{loading ? '...' : `${requests.length}건`}</span>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full">
          <thead>
            <tr className="border-b border-gray-800">
              {['제목', '엠바고 일시', '상태', 'PDF', '태그', '액션'].map((col, i) => (
                <th
                  key={col}
                  className={`text-xs font-medium text-gray-600 uppercase tracking-wider px-4 py-3 ${
                    i === 2 || i === 4 || i === 0 ? 'text-left' : i === 3 ? 'text-center' : i === 5 ? 'text-right' : 'text-left'
                  }`}
                >
                  {col}
                </th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-800/50">
            {loading ? (
              <LoadingState />
            ) : requests.length === 0 ? (
              <EmptyState />
            ) : (
              requests.map(req => (
                <tr key={req.id} className="hover:bg-gray-800/40 transition-colors group">
                  {/* Title */}
                  <td className="px-4 py-3 max-w-xs">
                    <p className="text-sm font-medium text-gray-200 group-hover:text-white transition-colors truncate">
                      {req.title}
                    </p>
                    {req.description && (
                      <p className="text-xs text-gray-600 mt-0.5 truncate">{req.description}</p>
                    )}
                  </td>

                  {/* Embargo datetime */}
                  <td className="px-4 py-3 whitespace-nowrap">
                    <span className="text-sm text-gray-400 font-mono tabular-nums">{formatDate(req.embargo_at)}</span>
                  </td>

                  {/* Status inline select */}
                  <td className="px-4 py-3">
                    <select
                      value={req.status}
                      onChange={e => onStatusChange(req.id, e.target.value)}
                      aria-label="상태 변경"
                      className={`text-xs font-medium rounded-full px-3 py-1 border cursor-pointer focus:outline-none transition-colors ${STATUS_STYLE[req.status] ?? STATUS_STYLE.requested}`}
                      style={{ appearance: 'none', paddingRight: '0.75rem' }}
                    >
                      {STATUS_OPTIONS.map(({ value, label }) => (
                        <option key={value} value={value} className="bg-gray-900 text-gray-300">{label}</option>
                      ))}
                    </select>
                  </td>

                  {/* PDF checkbox */}
                  <td className="px-4 py-3 text-center">
                    <input
                      type="checkbox"
                      checked={req.pdf_sent}
                      onChange={e => onPdfChange(req.id, e.target.checked)}
                      aria-label="PDF 발송 여부"
                      className="w-4 h-4 rounded border-gray-600 bg-gray-800 text-indigo-500 cursor-pointer focus:ring-indigo-500 focus:ring-offset-0 focus:ring-offset-gray-900"
                    />
                  </td>

                  {/* Tag */}
                  <td className="px-4 py-3">
                    {req.tag && (
                      <span className="inline-flex items-center px-2 py-0.5 rounded-md text-xs font-medium bg-gray-800 text-gray-400 border border-gray-700">
                        {req.tag}
                      </span>
                    )}
                  </td>

                  {/* Actions */}
                  <td className="px-4 py-3">
                    <div className="flex items-center justify-end gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                      <button
                        onClick={() => onEdit(req)}
                        aria-label="수정"
                        className="p-1.5 rounded-lg text-gray-600 hover:text-indigo-400 hover:bg-indigo-500/10 transition-colors"
                      >
                        <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
                        </svg>
                      </button>
                      <button
                        onClick={() => onDelete(req)}
                        aria-label="삭제"
                        className="p-1.5 rounded-lg text-gray-600 hover:text-red-400 hover:bg-red-500/10 transition-colors"
                      >
                        <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                        </svg>
                      </button>
                    </div>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  )
}
