'use client'
import { useState, useEffect } from 'react'
import { useRouter } from 'next/navigation'
import Navbar from '@/components/Navbar'
import type { Booking } from '@/types'

function formatDate(dateStr: string) {
  return new Date(dateStr + 'T00:00:00').toLocaleDateString('en-US', {
    weekday: 'short', month: 'short', day: 'numeric',
  })
}

function formatTime(time: string) {
  const [h, m] = time.split(':').map(Number)
  const ampm = h >= 12 ? 'PM' : 'AM'
  const hour = h % 12 || 12
  return `${hour}:${m.toString().padStart(2, '0')} ${ampm}`
}

export default function CoachDashboard() {
  const router = useRouter()
  const [bookings, setBookings] = useState<Booking[]>([])
  const [loading, setLoading] = useState(true)
  const [user, setUser] = useState<{ name: string; role: string } | null>(null)

  useEffect(() => {
    fetch('/api/auth/me')
      .then((r) => (r.ok ? r.json() : null))
      .then((u) => {
        if (!u || u.role !== 'coach') { router.push('/auth/login'); return }
        setUser(u)
        return fetch('/api/bookings').then((r) => r.json())
      })
      .then((data) => data && setBookings(data))
      .finally(() => setLoading(false))
  }, [router])

  async function cancelBooking(id: number) {
    if (!confirm('Cancel this session?')) return
    const res = await fetch(`/api/bookings/${id}`, { method: 'DELETE' })
    if (res.ok) setBookings((prev) => prev.filter((b) => b.id !== id))
  }

  const today = new Date().toISOString().split('T')[0]
  const upcoming = bookings.filter((b) => b.date >= today)
  const past = bookings.filter((b) => b.date < today)

  if (loading) return <><Navbar /><div className="flex justify-center py-32 text-gray-400">Loading…</div></>

  return (
    <>
      <Navbar />
      <div className="max-w-4xl mx-auto px-4 py-10">
        <div className="mb-8">
          <h1 className="text-3xl font-bold">Welcome back, {user?.name?.split(' ')[0]}</h1>
          <p className="text-gray-500 mt-1">Here are your upcoming coaching sessions.</p>
        </div>

        {/* Stats row */}
        <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 mb-10">
          {[
            { label: 'Upcoming sessions', value: upcoming.length },
            { label: 'Completed sessions', value: past.length },
            { label: 'Total students helped', value: new Set(bookings.map((b) => b.student_id)).size },
          ].map((s) => (
            <div key={s.label} className="bg-white rounded-xl border border-gray-200 p-5">
              <p className="text-3xl font-bold text-brand-700">{s.value}</p>
              <p className="text-sm text-gray-500 mt-1">{s.label}</p>
            </div>
          ))}
        </div>

        <div className="flex items-center justify-between mb-5">
          <h2 className="text-xl font-bold">Upcoming sessions</h2>
          <a href="/coach/schedule" className="text-sm text-brand-700 font-medium hover:underline">
            Manage schedule →
          </a>
        </div>

        {upcoming.length === 0 ? (
          <div className="bg-white rounded-xl border border-gray-200 p-10 text-center text-gray-400">
            <p className="text-4xl mb-3">📅</p>
            <p className="font-medium">No upcoming sessions</p>
            <p className="text-sm mt-1">
              <a href="/coach/schedule" className="text-brand-700 hover:underline">Add availability slots</a> so students can book time with you.
            </p>
          </div>
        ) : (
          <div className="space-y-4">
            {upcoming.map((b) => (
              <div key={b.id} className="bg-white rounded-xl border border-gray-200 p-5 flex flex-col sm:flex-row sm:items-center gap-4">
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-1">
                    <span className="font-semibold">{b.student_name}</span>
                    {b.event_type && (
                      <span className="px-2 py-0.5 bg-brand-100 text-brand-700 text-xs rounded-full font-medium">{b.event_type}</span>
                    )}
                  </div>
                  <p className="text-sm text-gray-500">
                    {formatDate(b.date)} &middot; {formatTime(b.start_time)} &middot; {b.duration} min
                  </p>
                  {b.student_notes && (
                    <p className="text-xs text-gray-400 mt-1 italic">&ldquo;{b.student_notes}&rdquo;</p>
                  )}
                </div>
                <button
                  onClick={() => cancelBooking(b.id)}
                  className="text-sm text-red-600 hover:text-red-800 font-medium shrink-0"
                >
                  Cancel
                </button>
              </div>
            ))}
          </div>
        )}

        {past.length > 0 && (
          <>
            <h2 className="text-xl font-bold mt-10 mb-5">Past sessions</h2>
            <div className="space-y-3">
              {past.slice(0, 5).map((b) => (
                <div key={b.id} className="bg-gray-50 rounded-xl border border-gray-100 p-4 flex items-center gap-4 opacity-70">
                  <div className="flex-1">
                    <span className="font-medium text-sm">{b.student_name}</span>
                    {b.event_type && <span className="ml-2 text-xs text-gray-400">{b.event_type}</span>}
                    <p className="text-xs text-gray-400">{formatDate(b.date)} &middot; {formatTime(b.start_time)}</p>
                  </div>
                  <span className="text-xs text-gray-400">Completed</span>
                </div>
              ))}
            </div>
          </>
        )}
      </div>
    </>
  )
}
