'use client'
import { useState, useEffect } from 'react'
import { useRouter } from 'next/navigation'
import Navbar from '@/components/Navbar'

interface SlotRow {
  id: number
  date: string
  start_time: string
  duration: number
  event_type: string | null
  notes: string | null
  is_booked: number
  student_name?: string
  booking_notes?: string
  booking_id?: number
}

const DEBATE_EVENTS = [
  'Lincoln-Douglas', 'Policy', 'Public Forum', 'Congressional',
  'Extemporaneous', 'Original Oratory', 'Impromptu', 'IPDA', 'Big Questions',
]
const DURATIONS = [30, 45, 60, 90, 120]

function formatDate(dateStr: string) {
  return new Date(dateStr + 'T00:00:00').toLocaleDateString('en-US', {
    weekday: 'short', month: 'short', day: 'numeric',
  })
}
function formatTime(time: string) {
  const [h, m] = time.split(':').map(Number)
  const ampm = h >= 12 ? 'PM' : 'AM'
  return `${h % 12 || 12}:${m.toString().padStart(2, '0')} ${ampm}`
}

export default function CoachSchedule() {
  const router = useRouter()
  const [slots, setSlots] = useState<SlotRow[]>([])
  const [loading, setLoading] = useState(true)
  const [showForm, setShowForm] = useState(false)
  const [submitting, setSubmitting] = useState(false)
  const [error, setError] = useState('')
  const [form, setForm] = useState({
    date: '',
    start_time: '',
    duration: 60,
    event_type: '',
    notes: '',
  })

  useEffect(() => {
    fetch('/api/auth/me')
      .then((r) => (r.ok ? r.json() : null))
      .then((u) => {
        if (!u || u.role !== 'coach') { router.push('/auth/login'); return }
        return fetch('/api/slots').then((r) => r.json())
      })
      .then((data) => data && setSlots(data))
      .finally(() => setLoading(false))
  }, [router])

  async function addSlot(e: React.FormEvent) {
    e.preventDefault()
    setError('')
    setSubmitting(true)
    try {
      const res = await fetch('/api/slots', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...form, event_type: form.event_type || null }),
      })
      const data = await res.json()
      if (!res.ok) { setError(data.error); return }
      setSlots((prev) => [...prev, data].sort((a, b) => a.date.localeCompare(b.date) || a.start_time.localeCompare(b.start_time)))
      setShowForm(false)
      setForm({ date: '', start_time: '', duration: 60, event_type: '', notes: '' })
    } catch {
      setError('Failed to add slot')
    } finally {
      setSubmitting(false)
    }
  }

  async function deleteSlot(id: number) {
    if (!confirm('Remove this slot?')) return
    const res = await fetch(`/api/slots/${id}`, { method: 'DELETE' })
    if (res.ok) setSlots((prev) => prev.filter((s) => s.id !== id))
    else {
      const d = await res.json()
      alert(d.error)
    }
  }

  const today = new Date().toISOString().split('T')[0]
  const upcoming = slots.filter((s) => s.date >= today)
  const past = slots.filter((s) => s.date < today)

  if (loading) return <><Navbar /><div className="flex justify-center py-32 text-gray-400">Loading…</div></>

  return (
    <>
      <Navbar />
      <div className="max-w-4xl mx-auto px-4 py-10">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-3xl font-bold">My Schedule</h1>
            <p className="text-gray-500 mt-1">Manage your availability slots</p>
          </div>
          <button
            onClick={() => setShowForm(!showForm)}
            className="px-5 py-2.5 bg-brand-700 text-white rounded-xl font-semibold hover:bg-brand-800 transition text-sm"
          >
            {showForm ? 'Cancel' : '+ Add slot'}
          </button>
        </div>

        {/* Add slot form */}
        {showForm && (
          <div className="bg-white rounded-2xl border border-gray-200 p-6 mb-8 shadow-sm">
            <h2 className="font-bold text-lg mb-4">New availability slot</h2>
            {error && <p className="text-red-600 text-sm mb-3">{error}</p>}
            <form onSubmit={addSlot} className="grid sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium mb-1.5">Date</label>
                <input
                  type="date"
                  required
                  min={today}
                  value={form.date}
                  onChange={(e) => setForm({ ...form, date: e.target.value })}
                  className="w-full px-4 py-2.5 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-brand-500 text-sm"
                />
              </div>
              <div>
                <label className="block text-sm font-medium mb-1.5">Start time</label>
                <input
                  type="time"
                  required
                  value={form.start_time}
                  onChange={(e) => setForm({ ...form, start_time: e.target.value })}
                  className="w-full px-4 py-2.5 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-brand-500 text-sm"
                />
              </div>
              <div>
                <label className="block text-sm font-medium mb-1.5">Duration (minutes)</label>
                <select
                  value={form.duration}
                  onChange={(e) => setForm({ ...form, duration: Number(e.target.value) })}
                  className="w-full px-4 py-2.5 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-brand-500 text-sm"
                >
                  {DURATIONS.map((d) => (
                    <option key={d} value={d}>{d} min</option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium mb-1.5">Event type (optional)</label>
                <select
                  value={form.event_type}
                  onChange={(e) => setForm({ ...form, event_type: e.target.value })}
                  className="w-full px-4 py-2.5 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-brand-500 text-sm"
                >
                  <option value="">Any event</option>
                  {DEBATE_EVENTS.map((ev) => <option key={ev} value={ev}>{ev}</option>)}
                </select>
              </div>
              <div className="sm:col-span-2">
                <label className="block text-sm font-medium mb-1.5">Notes (optional)</label>
                <input
                  type="text"
                  value={form.notes}
                  onChange={(e) => setForm({ ...form, notes: e.target.value })}
                  placeholder="e.g., Focus on cross-ex, bring your case"
                  className="w-full px-4 py-2.5 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-brand-500 text-sm"
                />
              </div>
              <div className="sm:col-span-2 flex justify-end">
                <button
                  type="submit"
                  disabled={submitting}
                  className="px-6 py-2.5 bg-brand-700 text-white rounded-lg font-semibold hover:bg-brand-800 transition disabled:opacity-60 text-sm"
                >
                  {submitting ? 'Adding…' : 'Add slot'}
                </button>
              </div>
            </form>
          </div>
        )}

        {/* Upcoming slots */}
        <h2 className="text-xl font-bold mb-4">Upcoming slots ({upcoming.length})</h2>
        {upcoming.length === 0 ? (
          <div className="bg-white rounded-xl border border-gray-200 p-10 text-center text-gray-400 mb-8">
            <p className="text-4xl mb-3">🗓</p>
            <p className="font-medium">No upcoming slots</p>
            <p className="text-sm mt-1">Add availability above so students can book you.</p>
          </div>
        ) : (
          <div className="space-y-3 mb-10">
            {upcoming.map((slot) => (
              <div key={slot.id} className={`bg-white rounded-xl border p-4 flex flex-col sm:flex-row sm:items-center gap-3 ${slot.is_booked ? 'border-green-200 bg-green-50' : 'border-gray-200'}`}>
                <div className="flex-1">
                  <div className="flex items-center gap-2 flex-wrap">
                    <span className="font-semibold text-sm">{formatDate(slot.date)}</span>
                    <span className="text-gray-400 text-sm">·</span>
                    <span className="text-sm text-gray-600">{formatTime(slot.start_time)}</span>
                    <span className="text-gray-400 text-sm">·</span>
                    <span className="text-sm text-gray-600">{slot.duration} min</span>
                    {slot.event_type && (
                      <span className="px-2 py-0.5 bg-brand-100 text-brand-700 text-xs rounded-full">{slot.event_type}</span>
                    )}
                    {slot.is_booked ? (
                      <span className="px-2 py-0.5 bg-green-100 text-green-700 text-xs rounded-full font-medium">Booked</span>
                    ) : (
                      <span className="px-2 py-0.5 bg-gray-100 text-gray-500 text-xs rounded-full">Open</span>
                    )}
                  </div>
                  {slot.student_name && (
                    <p className="text-sm text-green-700 mt-1">Student: {slot.student_name}</p>
                  )}
                  {slot.notes && <p className="text-xs text-gray-400 mt-0.5">{slot.notes}</p>}
                </div>
                {!slot.is_booked && (
                  <button
                    onClick={() => deleteSlot(slot.id)}
                    className="text-sm text-red-500 hover:text-red-700 font-medium shrink-0"
                  >
                    Remove
                  </button>
                )}
              </div>
            ))}
          </div>
        )}

        {past.length > 0 && (
          <>
            <h2 className="text-xl font-bold mb-4 text-gray-400">Past slots</h2>
            <div className="space-y-2">
              {past.slice(0, 10).map((slot) => (
                <div key={slot.id} className="bg-gray-50 rounded-xl border border-gray-100 p-3 flex items-center gap-3 opacity-60 text-sm">
                  <span className="text-gray-500">{formatDate(slot.date)}</span>
                  <span className="text-gray-400">·</span>
                  <span className="text-gray-500">{formatTime(slot.start_time)}</span>
                  <span className="text-gray-400">·</span>
                  <span className="text-gray-500">{slot.duration} min</span>
                  {slot.event_type && <span className="text-gray-400">{slot.event_type}</span>}
                  <span className="ml-auto text-xs text-gray-400">{slot.is_booked ? 'Completed' : 'Not booked'}</span>
                </div>
              ))}
            </div>
          </>
        )}
      </div>
    </>
  )
}
