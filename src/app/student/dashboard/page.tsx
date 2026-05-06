'use client'
import { useState, useEffect } from 'react'
import Link from 'next/link'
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
  return `${h % 12 || 12}:${m.toString().padStart(2, '0')} ${ampm}`
}

export default function StudentDashboard() {
  const router = useRouter()
  const [bookings, setBookings] = useState<Booking[]>([])
  const [loading, setLoading] = useState(true)
  const [user, setUser] = useState<{ name: string } | null>(null)

  useEffect(() => {
    fetch('/api/auth/me')
      .then((r) => (r.ok ? r.json() : null))
      .then((u) => {
        if (!u || u.role !== 'student') { router.push('/auth/login'); return }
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
          <h1 className="text-3xl font-bold">My Sessions</h1>
          <p className="text-gray-500 mt-1">Track your upcoming and past coaching sessions.</p>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 mb-10">
          {[
            { label: 'Upcoming sessions', value: upcoming.length },
            { label: 'Completed sessions', value: past.length },
            { label: 'Coaches worked with', value: new Set(bookings.map((b) => b.coach_id)).size },
          ].map((s) => (
            <div key={s.label} className="bg-white rounded-xl border border-gray-200 p-5">
              <p className="text-3xl font-bold text-brand-700">{s.value}</p>
              <p className="text-sm text-gray-500 mt-1">{s.label}</p>
            </div>
          ))}
        </div>

        <div className="flex items-center justify-between mb-5">
          <h2 className="text-xl font-bold">Upcoming sessions</h2>
          <Link href="/student/coaches" className="text-sm text-brand-700 font-medium hover:underline">
            Find coaches →
          </Link>
        </div>

        {upcoming.length === 0 ? (
          <div className="bg-white rounded-xl border border-gray-200 p-10 text-center text-gray-400 mb-10">
            <p className="text-4xl mb-3">📅</p>
            <p className="font-medium">No upcoming sessions</p>
            <p className="text-sm mt-1">
              <Link href="/student/coaches" className="text-brand-700 hover:underline">Browse coaches</Link> to book your first session.
            </p>
          </div>
        ) : (
          <div className="space-y-4 mb-10">
            {upcoming.map((b) => (
              <div key={b.id} className="bg-white rounded-xl border border-brand-100 bg-brand-50/20 p-5 flex flex-col sm:flex-row sm:items-center gap-4">
                <div className="flex items-center gap-3 flex-1">
                  <div className="w-10 h-10 rounded-full bg-brand-100 flex items-center justify-center text-brand-700 font-bold text-sm shrink-0">
                    {b.coach_name.charAt(0)}
                  </div>
                  <div>
                    <p className="font-semibold">{b.coach_name}</p>
                    <p className="text-sm text-gray-500">
                      {formatDate(b.date)} &middot; {formatTime(b.start_time)} &middot; {b.duration} min
                      {b.event_type && <span className="ml-2 px-2 py-0.5 bg-brand-100 text-brand-700 text-xs rounded-full">{b.event_type}</span>}
                    </p>
                    {b.student_notes && (
                      <p className="text-xs text-gray-400 mt-0.5 italic">&ldquo;{b.student_notes}&rdquo;</p>
                    )}
                  </div>
                </div>
                <div className="flex gap-3 shrink-0">
                  <Link
                    href={`/student/coaches/${b.coach_id}`}
                    className="text-sm text-brand-700 font-medium hover:underline"
                  >
                    Coach profile
                  </Link>
                  <button
                    onClick={() => cancelBooking(b.id)}
                    className="text-sm text-red-500 hover:text-red-700 font-medium"
                  >
                    Cancel
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}

        {past.length > 0 && (
          <>
            <h2 className="text-xl font-bold mb-5">Past sessions</h2>
            <div className="space-y-3">
              {past.map((b) => (
                <div key={b.id} className="bg-gray-50 rounded-xl border border-gray-100 p-4 flex items-center gap-4 opacity-70">
                  <div className="w-9 h-9 rounded-full bg-gray-200 flex items-center justify-center text-gray-500 font-bold text-sm shrink-0">
                    {b.coach_name.charAt(0)}
                  </div>
                  <div className="flex-1">
                    <p className="font-medium text-sm">{b.coach_name}</p>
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
