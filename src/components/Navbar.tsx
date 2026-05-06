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
    <nav className="bg-brand-800 border-b border-brand-900 sticky top-0 z-10 shadow-sm">
      <div className="max-w-6xl mx-auto px-4 flex items-center justify-between h-16">
        <Link href="/" className="flex items-center gap-2.5">
          <span className="text-2xl">🎙</span>
          <div className="leading-tight">
            <span className="block font-extrabold text-white text-base tracking-wide">AH Patriots</span>
            <span className="block text-gold-400 text-[10px] font-semibold uppercase tracking-widest leading-none">
              Speech &amp; Debate
            </span>
          </div>
        </Link>

        <div className="flex items-center gap-4">
          {loading ? null : user ? (
            <>
              <span className="text-sm text-brand-200 hidden sm:block">
                {user.name} &middot; <span className="capitalize">{user.role}</span>
              </span>
              {user.role === 'coach' ? (
                <>
                  <Link href="/coach/dashboard" className="text-sm font-medium text-brand-100 hover:text-white transition">
                    Dashboard
                  </Link>
                  <Link href="/coach/schedule" className="text-sm font-medium text-brand-100 hover:text-white transition">
                    My Schedule
                  </Link>
                </>
              ) : (
                <>
                  <Link href="/student/dashboard" className="text-sm font-medium text-brand-100 hover:text-white transition">
                    My Sessions
                  </Link>
                  <Link href="/student/coaches" className="text-sm font-medium text-brand-100 hover:text-white transition">
                    Find Coaches
                  </Link>
                </>
              )}
              <Link href="/profile" className="text-sm font-medium text-brand-100 hover:text-white transition">
                Profile
              </Link>
              <button
                onClick={logout}
                className="text-sm px-3 py-1.5 rounded-lg border border-brand-600 text-brand-100 hover:bg-brand-700 transition"
              >
                Sign out
              </button>
            </>
          ) : (
            <>
              <Link href="/auth/login" className="text-sm font-medium text-brand-100 hover:text-white transition">
                Sign in
              </Link>
              <Link
                href="/auth/register"
                className="text-sm px-4 py-1.5 bg-gold-500 text-white rounded-lg hover:bg-gold-600 transition font-semibold"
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
