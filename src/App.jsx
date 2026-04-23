import { useState, useEffect, useMemo } from 'react'
import { supabase } from './lib/supabase'
import Header from './components/Header'
import SummaryCards from './components/SummaryCards'
import FilterBar from './components/FilterBar'
import RequestTable from './components/RequestTable'
import RequestModal from './components/RequestModal'
import DeleteConfirm from './components/DeleteConfirm'

function getDateRange(filter, customRange) {
  const now = new Date()

  if (filter === 'today') {
    const start = new Date(now); start.setHours(0, 0, 0, 0)
    const end = new Date(now); end.setHours(23, 59, 59, 999)
    return { start, end }
  }

  if (filter === 'week') {
    const day = now.getDay()
    const diff = day === 0 ? -6 : 1 - day
    const start = new Date(now)
    start.setDate(now.getDate() + diff)
    start.setHours(0, 0, 0, 0)
    const end = new Date(start)
    end.setDate(start.getDate() + 6)
    end.setHours(23, 59, 59, 999)
    return { start, end }
  }

  if (filter === 'custom' && customRange.start && customRange.end) {
    const start = new Date(customRange.start); start.setHours(0, 0, 0, 0)
    const end = new Date(customRange.end); end.setHours(23, 59, 59, 999)
    return { start, end }
  }

  return null
}

export default function App() {
  const [requests, setRequests] = useState([])
  const [loading, setLoading] = useState(true)
  const [dateFilter, setDateFilter] = useState('all')
  const [statusFilter, setStatusFilter] = useState('all')
  const [tagFilter, setTagFilter] = useState('all')
  const [customRange, setCustomRange] = useState({ start: '', end: '' })
  const [modalOpen, setModalOpen] = useState(false)
  const [editingRequest, setEditingRequest] = useState(null)
  const [deleteTarget, setDeleteTarget] = useState(null)

  useEffect(() => { fetchRequests() }, [])

  async function fetchRequests() {
    setLoading(true)
    const { data, error } = await supabase
      .from('embargo_requests')
      .select('*')
      .order('embargo_at', { ascending: true })
    if (!error && data) setRequests(data)
    setLoading(false)
  }

  const todayStats = useMemo(() => {
    const now = new Date()
    const todayStart = new Date(now); todayStart.setHours(0, 0, 0, 0)
    const todayEnd = new Date(now); todayEnd.setHours(23, 59, 59, 999)
    const in24h = new Date(now.getTime() + 24 * 60 * 60 * 1000)

    const todayItems = requests.filter(r => {
      const at = new Date(r.embargo_at)
      return at >= todayStart && at <= todayEnd
    })

    return {
      total: todayItems.length,
      requested: todayItems.filter(r => r.status === 'requested').length,
      in_progress: todayItems.filter(r => r.status === 'in_progress').length,
      completed: todayItems.filter(r => r.status === 'completed').length,
      upcoming24h: requests.filter(r => {
        const at = new Date(r.embargo_at)
        return at >= now && at <= in24h
      }).length,
    }
  }, [requests])

  const availableTags = useMemo(() => {
    return [...new Set(requests.map(r => r.tag).filter(Boolean))]
  }, [requests])

  const filteredRequests = useMemo(() => {
    let result = requests

    const range = getDateRange(dateFilter, customRange)
    if (range) {
      result = result.filter(r => {
        const at = new Date(r.embargo_at)
        return at >= range.start && at <= range.end
      })
    }

    if (statusFilter !== 'all') {
      result = result.filter(r => r.status === statusFilter)
    }

    if (tagFilter !== 'all') {
      result = result.filter(r => r.tag === tagFilter)
    }

    return result
  }, [requests, dateFilter, statusFilter, tagFilter, customRange])

  async function handleStatusChange(id, newStatus) {
    setRequests(prev => prev.map(r => r.id === id ? { ...r, status: newStatus } : r))
    const { error } = await supabase
      .from('embargo_requests')
      .update({ status: newStatus })
      .eq('id', id)
    if (error) fetchRequests()
  }

  async function handlePdfChange(id, checked) {
    setRequests(prev => prev.map(r => r.id === id ? { ...r, pdf_sent: checked } : r))
    const { error } = await supabase
      .from('embargo_requests')
      .update({ pdf_sent: checked })
      .eq('id', id)
    if (error) fetchRequests()
  }

  async function handleSave(formData) {
    if (editingRequest) {
      const { error } = await supabase
        .from('embargo_requests')
        .update(formData)
        .eq('id', editingRequest.id)
      if (!error) {
        setRequests(prev =>
          prev
            .map(r => r.id === editingRequest.id ? { ...r, ...formData } : r)
            .sort((a, b) => new Date(a.embargo_at) - new Date(b.embargo_at))
        )
      }
    } else {
      const { data, error } = await supabase
        .from('embargo_requests')
        .insert([formData])
        .select()
      if (!error && data) {
        setRequests(prev =>
          [...prev, ...data].sort((a, b) => new Date(a.embargo_at) - new Date(b.embargo_at))
        )
      }
    }
    setModalOpen(false)
    setEditingRequest(null)
  }

  async function handleDelete(id) {
    const { error } = await supabase
      .from('embargo_requests')
      .delete()
      .eq('id', id)
    if (!error) setRequests(prev => prev.filter(r => r.id !== id))
    setDeleteTarget(null)
  }

  function openEdit(req) {
    setEditingRequest(req)
    setModalOpen(true)
  }

  function openCreate() {
    setEditingRequest(null)
    setModalOpen(true)
  }

  return (
    <div className="min-h-screen bg-gray-950 text-gray-100">
      <Header onNewRequest={openCreate} />

      <main className="max-w-7xl mx-auto px-4 sm:px-6 py-8 space-y-5">
        <SummaryCards stats={todayStats} />

        <FilterBar
          dateFilter={dateFilter}
          statusFilter={statusFilter}
          tagFilter={tagFilter}
          customRange={customRange}
          availableTags={availableTags}
          onDateChange={setDateFilter}
          onStatusChange={setStatusFilter}
          onTagChange={setTagFilter}
          onCustomRangeChange={setCustomRange}
        />

        <RequestTable
          requests={filteredRequests}
          loading={loading}
          onStatusChange={handleStatusChange}
          onPdfChange={handlePdfChange}
          onEdit={openEdit}
          onDelete={setDeleteTarget}
        />
      </main>

      {modalOpen && (
        <RequestModal
          request={editingRequest}
          onSave={handleSave}
          onClose={() => { setModalOpen(false); setEditingRequest(null) }}
        />
      )}

      {deleteTarget && (
        <DeleteConfirm
          request={deleteTarget}
          onConfirm={() => handleDelete(deleteTarget.id)}
          onCancel={() => setDeleteTarget(null)}
        />
      )}
    </div>
  )
}
