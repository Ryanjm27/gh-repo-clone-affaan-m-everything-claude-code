'use client'
import { useState, useEffect } from 'react'
import { useRouter, useParams } from 'next/navigation'
import Link from 'next/link'
import Navbar from '@/components/Navbar'

interface SlotItem {
  id: number
  date: string
  start_time: string
  duration: number
  event_type: string | null
  notes: string | null
  coach_name: string
}

interface CoachProfile {
  id: number
  name: string
  bio: string | null
  events: string[]
  slots: SlotItem[]
}

function formatDate(dateStr: string) {
  return new Date(dateStr + 'T00:00:00').toLocaleDateString('en-US', {
    weekday: 'long', month: 'long', day: 'numeric',
  })
}
function formatTime(time: string) {
  const [h, m] = time.split(':').map(Number)
  const ampm = h >= 12 ? 'PM' : 'AM'
  return `${h % 12 || 12}:${m.toString().padStart(2, '0')} ${ampm}`
}

export default function CoachProfilePage() {
  const router = useRouter()
  const { id } = useParams()
  const [coach, setCoach] = useState<CoachProfile | null>(null)
  const [loading, setLoading] = useState(true)
  const [booking, setBooking] = useState<number | null>(null)
  const [bookingNotes, setBookingNotes] = useState('')
  const [confirmSlot, setConfirmSlot] = useState<SlotItem | null>(null)
  const [success, setSuccess] = useState('')
  const [error, setError] = useState('')

  useEffect(() => {
    fetch('/api/auth/me')
      .then((r) => (r.ok ? r.json() : null))
      .then((u) => {
        if (!u) { router.push('/auth/login'); return }
        if (u.role === 'coach') { router.push('/coach/dashboard'); return }
        return fetch(`/api/coaches/${id}`).then((r) => r.json())
      })
      .then((data) => data && setCoach(data))
      .finally(() => setLoading(false))
  }, [router, id])

  async function bookSlot() {
    if (!confirmSlot) return
    setBooking(confirmSlot.id)
    setError('')
    try {
      const res = await fetch('/api/bookings', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ slot_id: confirmSlot.id, student_notes: bookingNotes || null }),
      })
      const data = await res.json()
      if (!res.ok) { setError(data.error); return }
      setSuccess(`Session booked! ${formatDate(confirmSlot.date)} at ${formatTime(confirmSlot.start_time)}`)
      setCoach((prev) =>
        prev ? { ...prev, slots: prev.slots.filter((s) => s.id !== confirmSlot.id) } : prev
      )
      setConfirmSlot(null)
      setBookingNotes('')
    } catch {
      setError('Booking failed')
    } finally {
      setBooking(null)
    }
  }

  if (loading) return <><Navbar /><div className="flex justify-center py-32 text-gray-400">Loading…</div></>
  if (!coach) return <><Navbar /><div className="text-center py-20 text-gray-400">Coach not found.</div></>

  const slotsByDate: Record<string, SlotItem[]> = {}
  coach.slots.forEach((s) => {
    if (!slotsByDate[s.date]) slotsByDate[s.date] = []
    slotsByDate[s.date].push(s)
  })

  return (
    <>
      <Navbar />
      <div className="max-w-4xl mx-auto px-4 py-10">
        {/* Back */}
        <Link href="/student/coaches" className="text-sm text-brand-700 hover:underline mb-6 inline-block">
          ← Back to coaches
        </Link>

        {/* Coach header */}
        <div className="bg-white rounded-2xl border border-gray-200 p-8 mb-8">
          <div className="flex items-start gap-5">
            <div className="w-16 h-16 rounded-full bg-brand-100 flex items-center justify-center text-brand-700 font-bold text-2xl shrink-0">
              {coach.name.charAt(0).toUpperCase()}
            </div>
            <div className="flex-1">
              <h1 className="text-2xl font-bold">{coach.name}</h1>
              <p className="text-xs text-gold-600 font-semibold uppercase tracking-wide mt-0.5">AH Patriots Coach</p>
              {coach.bio && <p className="text-gray-500 mt-2 leading-relaxed">{coach.bio}</p>}
              {coach.events.length > 0 && (
                <div className="flex flex-wrap gap-2 mt-3">
                  {coach.events.map((ev) => (
                    <span key={ev} className="px-3 py-1 bg-brand-100 text-brand-700 rounded-full text-xs font-medium">{ev}</span>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>

        {success && (
          <div className="mb-6 p-4 bg-green-50 border border-green-200 text-green-800 rounded-xl text-sm font-medium">
            ✅ {success} — <Link href="/student/dashboard" className="underline">View your sessions</Link>
          </div>
        )}
        {error && (
          <div className="mb-6 p-4 bg-red-50 border border-red-200 text-red-700 rounded-xl text-sm">{error}</div>
        )}

        {/* Booking confirm modal */}
        {confirmSlot && (
          <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50 p-4">
            <div className="bg-white rounded-2xl p-8 w-full max-w-md shadow-2xl">
              <h2 className="text-xl font-bold mb-2">Confirm booking</h2>
              <p className="text-gray-500 text-sm mb-5">
                {coach.name} &middot; {formatDate(confirmSlot.date)} &middot; {formatTime(confirmSlot.start_time)} &middot; {confirmSlot.duration} min
                {confirmSlot.event_type && ` · ${confirmSlot.event_type}`}
              </p>
              <div className="mb-5">
                <label className="block text-sm font-medium mb-1.5">Notes for your coach (optional)</label>
                <textarea
                  value={bookingNotes}
                  onChange={(e) => setBookingNotes(e.target.value)}
                  rows={3}
                  placeholder="What would you like to work on? Bring any specific materials?"
                  className="w-full px-4 py-2.5 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-brand-500 text-sm resize-none"
                />
              </div>
              <div className="flex gap-3">
                <button
                  onClick={() => setConfirmSlot(null)}
                  className="flex-1 py-2.5 border border-gray-300 rounded-lg text-sm font-medium hover:bg-gray-50"
                >
                  Cancel
                </button>
                <button
                  onClick={bookSlot}
                  disabled={booking === confirmSlot.id}
                  className="flex-1 py-2.5 bg-brand-700 text-white rounded-lg text-sm font-semibold hover:bg-brand-800 disabled:opacity-60"
                >
                  {booking === confirmSlot.id ? 'Booking…' : 'Confirm booking'}
                </button>
              </div>
            </div>
          </div>
        )}

        {/* Available slots */}
        <h2 className="text-xl font-bold mb-5">Available sessions</h2>
        {Object.keys(slotsByDate).length === 0 ? (
          <div className="bg-white rounded-xl border border-gray-200 p-10 text-center text-gray-400">
            <p className="text-4xl mb-3">📭</p>
            <p className="font-medium">No open slots right now</p>
            <p className="text-sm mt-1">Check back later or explore other coaches.</p>
          </div>
        ) : (
          <div className="space-y-6">
            {Object.entries(slotsByDate).map(([date, daySlots]) => (
              <div key={date}>
                <h3 className="text-sm font-semibold text-gray-500 uppercase tracking-wide mb-3">{formatDate(date)}</h3>
                <div className="grid sm:grid-cols-2 gap-3">
                  {daySlots.map((slot) => (
                    <div key={slot.id} className="bg-white rounded-xl border border-gray-200 p-4 flex items-center justify-between gap-3">
                      <div>
                        <p className="font-semibold text-sm">{formatTime(slot.start_time)}</p>
                        <p className="text-xs text-gray-400">{slot.duration} min{slot.event_type ? ` · ${slot.event_type}` : ''}</p>
                        {slot.notes && <p className="text-xs text-gray-400 mt-0.5 italic">{slot.notes}</p>}
                      </div>
                      <button
                        onClick={() => setConfirmSlot(slot)}
                        className="shrink-0 px-4 py-2 bg-brand-700 text-white rounded-lg text-sm font-semibold hover:bg-brand-800 transition"
                      >
                        Book
                      </button>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </>
  )
}
