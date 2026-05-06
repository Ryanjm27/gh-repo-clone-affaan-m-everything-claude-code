'use client'
import { useState, useEffect } from 'react'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import Navbar from '@/components/Navbar'

interface CoachSummary {
  id: number
  name: string
  email: string
  bio: string | null
  events: string[]
}

export default function CoachesPage() {
  const router = useRouter()
  const [coaches, setCoaches] = useState<CoachSummary[]>([])
  const [filter, setFilter] = useState('')
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetch('/api/auth/me')
      .then((r) => (r.ok ? r.json() : null))
      .then((u) => {
        if (!u) { router.push('/auth/login'); return }
        return fetch('/api/coaches').then((r) => r.json())
      })
      .then((data) => data && setCoaches(data))
      .finally(() => setLoading(false))
  }, [router])

  const filtered = filter
    ? coaches.filter(
        (c) =>
          c.name.toLowerCase().includes(filter.toLowerCase()) ||
          c.events.some((e) => e.toLowerCase().includes(filter.toLowerCase())) ||
          c.bio?.toLowerCase().includes(filter.toLowerCase())
      )
    : coaches

  if (loading) return <><Navbar /><div className="flex justify-center py-32 text-gray-400">Loading…</div></>

  return (
    <>
      <Navbar />
      <div className="max-w-5xl mx-auto px-4 py-10">
        <div className="mb-8">
          <h1 className="text-3xl font-bold">Find a Coach</h1>
          <p className="text-gray-500 mt-1">Browse AH Patriots coaches and book a session that fits your schedule.</p>
        </div>

        {/* Search */}
        <div className="relative mb-8">
          <span className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400">🔍</span>
          <input
            type="text"
            value={filter}
            onChange={(e) => setFilter(e.target.value)}
            placeholder="Search by name, event type, or keyword…"
            className="w-full pl-11 pr-4 py-3 rounded-xl border border-gray-300 focus:outline-none focus:ring-2 focus:ring-brand-500 bg-white text-sm"
          />
        </div>

        {filtered.length === 0 ? (
          <div className="text-center py-20 text-gray-400">
            <p className="text-5xl mb-4">😕</p>
            <p className="font-medium">No coaches found</p>
            <p className="text-sm mt-1">Try a different search or check back later.</p>
          </div>
        ) : (
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {filtered.map((coach) => (
              <Link
                key={coach.id}
                href={`/student/coaches/${coach.id}`}
                className="bg-white rounded-2xl border border-gray-200 p-6 hover:shadow-md hover:border-brand-200 transition group"
              >
                <div className="flex items-center gap-3 mb-3">
                  <div className="w-12 h-12 rounded-full bg-brand-100 flex items-center justify-center text-brand-700 font-bold text-lg">
                    {coach.name.charAt(0).toUpperCase()}
                  </div>
                  <div>
                    <p className="font-semibold group-hover:text-brand-700 transition">{coach.name}</p>
                    <p className="text-xs text-gray-400">AH Patriots Coach</p>
                  </div>
                </div>
                {coach.bio && (
                  <p className="text-sm text-gray-500 line-clamp-2 mb-3">{coach.bio}</p>
                )}
                {coach.events.length > 0 && (
                  <div className="flex flex-wrap gap-1.5">
                    {coach.events.slice(0, 3).map((ev) => (
                      <span key={ev} className="px-2 py-0.5 bg-brand-50 text-brand-700 text-xs rounded-full">{ev}</span>
                    ))}
                    {coach.events.length > 3 && (
                      <span className="px-2 py-0.5 bg-gray-100 text-gray-500 text-xs rounded-full">+{coach.events.length - 3}</span>
                    )}
                  </div>
                )}
                <p className="text-xs text-brand-700 font-medium mt-4 group-hover:underline">View availability →</p>
              </Link>
            ))}
          </div>
        )}
      </div>
    </>
  )
}
