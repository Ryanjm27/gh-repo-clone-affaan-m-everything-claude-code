'use client'
import { useState, useEffect } from 'react'
import { useRouter } from 'next/navigation'
import Navbar from '@/components/Navbar'

const DEBATE_EVENTS = [
  'Lincoln-Douglas', 'Policy', 'Public Forum', 'Congressional',
  'Extemporaneous', 'Original Oratory', 'Impromptu', 'IPDA', 'Big Questions',
]

interface UserProfile {
  id: number
  name: string
  email: string
  role: 'coach' | 'student'
  bio: string | null
  events: string[]
}

export default function ProfilePage() {
  const router = useRouter()
  const [user, setUser] = useState<UserProfile | null>(null)
  const [loading, setLoading] = useState(true)
  const [saving, setSaving] = useState(false)
  const [success, setSuccess] = useState(false)
  const [error, setError] = useState('')
  const [bio, setBio] = useState('')
  const [events, setEvents] = useState<string[]>([])

  useEffect(() => {
    fetch('/api/auth/me')
      .then((r) => (r.ok ? r.json() : null))
      .then((u) => {
        if (!u) { router.push('/auth/login'); return }
        setUser(u)
        setBio(u.bio ?? '')
        setEvents(u.events ?? [])
      })
      .finally(() => setLoading(false))
  }, [router])

  function toggleEvent(ev: string) {
    setEvents((prev) =>
      prev.includes(ev) ? prev.filter((e) => e !== ev) : [...prev, ev]
    )
  }

  async function handleSave(e: React.FormEvent) {
    e.preventDefault()
    setSaving(true)
    setError('')
    setSuccess(false)
    try {
      const res = await fetch('/api/profile', {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ bio, events }),
      })
      if (!res.ok) {
        const d = await res.json()
        setError(d.error ?? 'Failed to save')
        return
      }
      setSuccess(true)
      setTimeout(() => setSuccess(false), 3000)
    } catch {
      setError('Something went wrong')
    } finally {
      setSaving(false)
    }
  }

  if (loading) return <><Navbar /><div className="flex justify-center py-32 text-gray-400">Loading…</div></>

  return (
    <>
      <Navbar />
      <div className="max-w-2xl mx-auto px-4 py-10">
        <div className="mb-8">
          <h1 className="text-3xl font-bold">Profile Settings</h1>
          <p className="text-gray-500 mt-1">Update your bio and event specialties.</p>
        </div>

        {/* User info (read-only) */}
        <div className="bg-white rounded-2xl border border-gray-200 p-6 mb-6">
          <div className="flex items-center gap-4">
            <div className="w-14 h-14 rounded-full bg-brand-100 flex items-center justify-center text-brand-700 font-bold text-xl shrink-0">
              {user?.name.charAt(0).toUpperCase()}
            </div>
            <div>
              <p className="font-bold text-lg">{user?.name}</p>
              <p className="text-sm text-gray-500">{user?.email}</p>
              <span className={`inline-block mt-1 px-2.5 py-0.5 rounded-full text-xs font-semibold capitalize ${
                user?.role === 'coach'
                  ? 'bg-brand-100 text-brand-700'
                  : 'bg-gold-100 text-gold-600'
              }`}>
                {user?.role === 'coach' ? '🏆 Coach' : '🎓 Student'}
              </span>
            </div>
          </div>
        </div>

        {/* Editable fields */}
        <form onSubmit={handleSave} className="bg-white rounded-2xl border border-gray-200 p-6 space-y-6">
          {success && (
            <div className="p-3 bg-green-50 border border-green-200 text-green-800 rounded-lg text-sm font-medium">
              ✅ Profile updated successfully
            </div>
          )}
          {error && (
            <div className="p-3 bg-red-50 border border-red-200 text-red-700 rounded-lg text-sm">{error}</div>
          )}

          <div>
            <label className="block text-sm font-medium mb-1.5">
              {user?.role === 'coach' ? 'Your bio' : 'About you'}
            </label>
            <textarea
              value={bio}
              onChange={(e) => setBio(e.target.value)}
              rows={4}
              className="w-full px-4 py-2.5 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-brand-500 text-sm resize-none"
              placeholder={
                user?.role === 'coach'
                  ? 'Tell students about your debate experience, achievements, and coaching style…'
                  : 'Share your debate experience, goals, and what you\'re looking to improve…'
              }
            />
          </div>

          <div>
            <label className="block text-sm font-medium mb-2">
              {user?.role === 'coach' ? 'Events you coach' : 'Events you compete in'}
            </label>
            <div className="flex flex-wrap gap-2">
              {DEBATE_EVENTS.map((ev) => (
                <button
                  key={ev}
                  type="button"
                  onClick={() => toggleEvent(ev)}
                  className={`px-3 py-1.5 rounded-full text-xs font-medium transition border ${
                    events.includes(ev)
                      ? 'bg-brand-700 text-white border-brand-700'
                      : 'bg-white text-gray-600 border-gray-300 hover:border-brand-400'
                  }`}
                >
                  {ev}
                </button>
              ))}
            </div>
          </div>

          <div className="flex justify-end">
            <button
              type="submit"
              disabled={saving}
              className="px-6 py-2.5 bg-brand-700 text-white rounded-lg font-semibold hover:bg-brand-800 transition disabled:opacity-60 text-sm"
            >
              {saving ? 'Saving…' : 'Save changes'}
            </button>
          </div>
        </form>

        {/* Navigation back */}
        <div className="mt-6 text-center">
          <button
            onClick={() => router.push(user?.role === 'coach' ? '/coach/dashboard' : '/student/dashboard')}
            className="text-sm text-brand-700 hover:underline font-medium"
          >
            ← Back to dashboard
          </button>
        </div>
      </div>
    </>
  )
}
