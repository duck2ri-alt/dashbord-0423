import { useState, useEffect, useRef } from 'react'

const STATUS_OPTIONS = [
  { value: 'requested', label: '요청됨' },
  { value: 'in_progress', label: '진행중' },
  { value: 'completed', label: '완료' },
]

function toLocalDatetimeValue(iso) {
  const d = iso ? new Date(iso) : new Date()
  d.setMinutes(d.getMinutes() - d.getTimezoneOffset())
  return d.toISOString().slice(0, 16)
}

export default function RequestModal({ request, onSave, onClose }) {
  const isEdit = !!request
  const titleRef = useRef(null)

  const [form, setForm] = useState({
    title: request?.title ?? '',
    description: request?.description ?? '',
    embargo_at: toLocalDatetimeValue(request?.embargo_at),
    status: request?.status ?? 'requested',
    pdf_sent: request?.pdf_sent ?? false,
    tag: request?.tag ?? '',
  })
  const [errors, setErrors] = useState({})
  const [saving, setSaving] = useState(false)

  useEffect(() => {
    titleRef.current?.focus()
    const onKey = (e) => { if (e.key === 'Escape') onClose() }
    document.addEventListener('keydown', onKey)
    return () => document.removeEventListener('keydown', onKey)
  }, [onClose])

  function set(key, value) {
    setForm(f => ({ ...f, [key]: value }))
    if (errors[key]) setErrors(e => ({ ...e, [key]: null }))
  }

  function validate() {
    const errs = {}
    if (!form.title.trim()) errs.title = '제목을 입력해주세요.'
    if (!form.embargo_at) errs.embargo_at = '엠바고 일시를 선택해주세요.'
    return errs
  }

  async function handleSubmit(e) {
    e.preventDefault()
    const errs = validate()
    if (Object.keys(errs).length > 0) { setErrors(errs); return }

    setSaving(true)
    await onSave({
      title: form.title.trim(),
      description: form.description.trim() || null,
      embargo_at: new Date(form.embargo_at).toISOString(),
      status: form.status,
      pdf_sent: form.pdf_sent,
      tag: form.tag.trim() || null,
    })
    setSaving(false)
  }

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4"
      role="dialog"
      aria-modal="true"
      aria-label={isEdit ? '요청 수정' : '신규 요청 등록'}
    >
      <div className="absolute inset-0 bg-black/70 backdrop-blur-sm" onClick={onClose} />

      <div className="relative w-full max-w-md bg-gray-900 border border-gray-700/80 rounded-2xl shadow-2xl animate-in fade-in slide-in-from-top-2 duration-200">
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-gray-800">
          <div className="flex items-center gap-2.5">
            <div className="w-7 h-7 rounded-lg bg-indigo-600/20 flex items-center justify-center">
              <svg className="w-3.5 h-3.5 text-indigo-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d={isEdit ? "M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" : "M12 4v16m8-8H4"} />
              </svg>
            </div>
            <h2 className="text-sm font-semibold text-white">{isEdit ? '요청 수정' : '신규 요청 등록'}</h2>
          </div>
          <button
            onClick={onClose}
            aria-label="닫기"
            className="p-1.5 rounded-lg text-gray-600 hover:text-gray-300 hover:bg-gray-800 transition-colors"
          >
            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="px-6 py-5 space-y-4">
          {/* Title */}
          <div>
            <label className="block text-xs font-medium text-gray-500 mb-1.5">
              제목 <span className="text-red-400">*</span>
            </label>
            <input
              ref={titleRef}
              type="text"
              value={form.title}
              onChange={e => set('title', e.target.value)}
              placeholder="요청 제목을 입력하세요"
              className={`w-full bg-gray-800 border rounded-lg px-3 py-2 text-sm text-gray-200 placeholder-gray-700 focus:outline-none focus:border-indigo-500 transition-colors ${errors.title ? 'border-red-500/70' : 'border-gray-700'}`}
            />
            {errors.title && <p className="mt-1 text-xs text-red-400">{errors.title}</p>}
          </div>

          {/* Description */}
          <div>
            <label className="block text-xs font-medium text-gray-500 mb-1.5">설명</label>
            <textarea
              value={form.description}
              onChange={e => set('description', e.target.value)}
              placeholder="상세 설명 (선택 사항)"
              rows={3}
              className="w-full bg-gray-800 border border-gray-700 rounded-lg px-3 py-2 text-sm text-gray-200 placeholder-gray-700 focus:outline-none focus:border-indigo-500 transition-colors resize-none"
            />
          </div>

          {/* Embargo datetime */}
          <div>
            <label className="block text-xs font-medium text-gray-500 mb-1.5">
              엠바고 일시 <span className="text-red-400">*</span>
            </label>
            <input
              type="datetime-local"
              value={form.embargo_at}
              onChange={e => set('embargo_at', e.target.value)}
              className={`w-full bg-gray-800 border rounded-lg px-3 py-2 text-sm text-gray-200 focus:outline-none focus:border-indigo-500 transition-colors ${errors.embargo_at ? 'border-red-500/70' : 'border-gray-700'}`}
            />
            {errors.embargo_at && <p className="mt-1 text-xs text-red-400">{errors.embargo_at}</p>}
          </div>

          {/* Status — edit mode only */}
          {isEdit && (
            <div>
              <label className="block text-xs font-medium text-gray-500 mb-1.5">상태</label>
              <select
                value={form.status}
                onChange={e => set('status', e.target.value)}
                className="w-full bg-gray-800 border border-gray-700 rounded-lg px-3 py-2 text-sm text-gray-200 focus:outline-none focus:border-indigo-500 transition-colors cursor-pointer"
              >
                {STATUS_OPTIONS.map(({ value, label }) => (
                  <option key={value} value={value}>{label}</option>
                ))}
              </select>
            </div>
          )}

          {/* PDF + Tag */}
          <div className="flex items-end gap-4">
            <div>
              <label className="block text-xs font-medium text-gray-500 mb-1.5">PDF 발송</label>
              <div className="flex items-center gap-2 h-9">
                <input
                  type="checkbox"
                  id="modal_pdf_sent"
                  checked={form.pdf_sent}
                  onChange={e => set('pdf_sent', e.target.checked)}
                  className="w-4 h-4 rounded border-gray-600 bg-gray-800 text-indigo-500 cursor-pointer focus:ring-indigo-500 focus:ring-offset-0"
                />
                <label htmlFor="modal_pdf_sent" className="text-xs text-gray-500 cursor-pointer select-none">발송 완료</label>
              </div>
            </div>
            <div className="flex-1">
              <label className="block text-xs font-medium text-gray-500 mb-1.5">태그</label>
              <input
                type="text"
                value={form.tag}
                onChange={e => set('tag', e.target.value)}
                placeholder="태그 입력 (선택)"
                className="w-full bg-gray-800 border border-gray-700 rounded-lg px-3 py-2 text-sm text-gray-200 placeholder-gray-700 focus:outline-none focus:border-indigo-500 transition-colors"
              />
            </div>
          </div>

          {/* Actions */}
          <div className="flex gap-3 pt-1">
            <button
              type="button"
              onClick={onClose}
              className="flex-1 px-4 py-2 bg-gray-800 hover:bg-gray-700 text-gray-300 text-sm font-medium rounded-lg transition-colors"
            >
              취소
            </button>
            <button
              type="submit"
              disabled={saving}
              className="flex-1 px-4 py-2 bg-indigo-600 hover:bg-indigo-500 active:bg-indigo-700 disabled:opacity-50 text-white text-sm font-medium rounded-lg transition-colors"
            >
              {saving ? '저장 중...' : '저장'}
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}
