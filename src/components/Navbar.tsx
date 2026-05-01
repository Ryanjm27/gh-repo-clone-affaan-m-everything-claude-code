'use client'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { useAuth } from '@/hooks/useAuth'

export default function Navbar() {
  const { user, loading } = useAuth()
  const router = useRouter()

  async function logout() {
    await fetch('/api/auth/logout', { method: 'POST' })
    router.push('/')
    router.refresh()
  }

  return (
    <nav className="bg-white border-b border-gray-200 sticky top-0 z-10">
      <div className="max-w-6xl mx-auto px-4 flex items-center justify-between h-16">
        <Link href="/" className="flex items-center gap-2 font-bold text-xl text-blue-700">
          <span className="text-2xl">🎙</span>
          DebateCoach
        </Link>

        <div className="flex items-center gap-4">
          {loading ? null : user ? (
            <>
              <span className="text-sm text-gray-500 hidden sm:block">
                {user.name} &middot; <span className="capitalize">{user.role}</span>
              </span>
              {user.role === 'coach' ? (
                <>
                  <Link href="/coach/dashboard" className="text-sm font-medium text-gray-700 hover:text-blue-700">
                    Dashboard
                  </Link>
                  <Link href="/coach/schedule" className="text-sm font-medium text-gray-700 hover:text-blue-700">
                    My Schedule
                  </Link>
                </>
              ) : (
                <>
                  <Link href="/student/dashboard" className="text-sm font-medium text-gray-700 hover:text-blue-700">
                    My Sessions
                  </Link>
                  <Link href="/student/coaches" className="text-sm font-medium text-gray-700 hover:text-blue-700">
                    Find Coaches
                  </Link>
                </>
              )}
              <button
                onClick={logout}
                className="text-sm px-3 py-1.5 rounded-lg border border-gray-300 hover:bg-gray-100 transition"
              >
                Sign out
              </button>
            </>
          ) : (
            <>
              <Link href="/auth/login" className="text-sm font-medium text-gray-700 hover:text-blue-700">
                Sign in
              </Link>
              <Link
                href="/auth/register"
                className="text-sm px-4 py-1.5 bg-blue-700 text-white rounded-lg hover:bg-blue-800 transition font-medium"
              >
                Get started
              </Link>
            </>
          )}
        </div>
      </div>
    </nav>
  )
}
