const DATE_PRESETS = [
  { value: 'all', label: '전체' },
  { value: 'today', label: '오늘' },
  { value: 'week', label: '이번 주' },
  { value: 'custom', label: '커스텀' },
]

const STATUS_OPTIONS = [
  { value: 'all', label: '전체 상태' },
  { value: 'requested', label: '요청됨' },
  { value: 'in_progress', label: '진행중' },
  { value: 'completed', label: '완료' },
]

export default function FilterBar({
  dateFilter, statusFilter, tagFilter, customRange,
  availableTags, onDateChange, onStatusChange, onTagChange, onCustomRangeChange,
}) {
  return (
    <div className="bg-gray-900 border border-gray-800 rounded-xl p-4 space-y-3">
      <div className="flex flex-wrap items-center gap-x-4 gap-y-3">
        {/* Date presets */}
        <div className="flex items-center gap-2">
          <span className="text-xs text-gray-600 font-medium uppercase tracking-wider whitespace-nowrap">날짜</span>
          <div className="flex gap-1">
            {DATE_PRESETS.map(({ value, label }) => (
              <button
                key={value}
                onClick={() => onDateChange(value)}
                className={`px-3 py-1.5 text-xs font-medium rounded-lg transition-colors ${
                  dateFilter === value
                    ? 'bg-indigo-600 text-white shadow-lg shadow-indigo-500/20'
                    : 'bg-gray-800 text-gray-400 hover:bg-gray-700 hover:text-gray-200'
                }`}
              >
                {label}
              </button>
            ))}
          </div>
        </div>

        {/* Status filter */}
        <div className="flex items-center gap-2">
          <span className="text-xs text-gray-600 font-medium uppercase tracking-wider">상태</span>
          <select
            value={statusFilter}
            onChange={e => onStatusChange(e.target.value)}
            className="bg-gray-800 border border-gray-700 rounded-lg px-3 py-1.5 text-xs text-gray-300 focus:outline-none focus:border-indigo-500 cursor-pointer transition-colors"
          >
            {STATUS_OPTIONS.map(({ value, label }) => (
              <option key={value} value={value}>{label}</option>
            ))}
          </select>
        </div>

        {/* Tag filter */}
        {availableTags.length > 0 && (
          <div className="flex items-center gap-2">
            <span className="text-xs text-gray-600 font-medium uppercase tracking-wider">태그</span>
            <select
              value={tagFilter}
              onChange={e => onTagChange(e.target.value)}
              className="bg-gray-800 border border-gray-700 rounded-lg px-3 py-1.5 text-xs text-gray-300 focus:outline-none focus:border-indigo-500 cursor-pointer transition-colors"
            >
              <option value="all">전체 태그</option>
              {availableTags.map(tag => (
                <option key={tag} value={tag}>{tag}</option>
              ))}
            </select>
          </div>
        )}
      </div>

      {/* Custom date range */}
      {dateFilter === 'custom' && (
        <div className="flex items-center gap-2 pt-1 border-t border-gray-800">
          <span className="text-xs text-gray-600 font-medium uppercase tracking-wider whitespace-nowrap">기간</span>
          <input
            type="date"
            value={customRange.start}
            onChange={e => onCustomRangeChange({ ...customRange, start: e.target.value })}
            className="bg-gray-800 border border-gray-700 rounded-lg px-3 py-1.5 text-xs text-gray-300 focus:outline-none focus:border-indigo-500 transition-colors"
          />
          <span className="text-gray-600 text-xs">~</span>
          <input
            type="date"
            value={customRange.end}
            onChange={e => onCustomRangeChange({ ...customRange, end: e.target.value })}
            className="bg-gray-800 border border-gray-700 rounded-lg px-3 py-1.5 text-xs text-gray-300 focus:outline-none focus:border-indigo-500 transition-colors"
          />
        </div>
      )}
    </div>
  )
}
