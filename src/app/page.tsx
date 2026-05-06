import Link from 'next/link'
import Navbar from '@/components/Navbar'

const EVENTS = [
  'Lincoln-Douglas', 'Policy', 'Public Forum', 'Congressional',
  'Extemporaneous', 'Original Oratory', 'Impromptu', 'IPDA', 'Big Questions',
]

export default function Home() {
  return (
    <>
      <Navbar />

      {/* Hero */}
      <section className="bg-gradient-to-br from-brand-900 via-brand-800 to-brand-700 text-white">
        <div className="max-w-6xl mx-auto px-4 py-24 text-center">
          <div className="inline-flex items-center gap-2 bg-brand-700/60 border border-brand-500/40 rounded-full px-4 py-1.5 text-sm font-medium mb-6">
            <span className="w-2 h-2 bg-gold-400 rounded-full"></span>
            American Heritage Schools Palm Beach
          </div>
          <h1 className="text-5xl sm:text-6xl font-extrabold tracking-tight mb-6 leading-tight">
            Patriots Speech &amp;<br />
            <span className="text-gold-400">Debate Coaching</span>
          </h1>
          <p className="text-xl text-brand-200 max-w-2xl mx-auto mb-10">
            Connect with experienced coaches from the AH Patriots speech &amp; debate team.
            Book personalized one-on-one sessions to sharpen your arguments, delivery, and round strategy.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              href="/auth/register?role=student"
              className="px-8 py-3.5 bg-white text-brand-800 font-semibold rounded-xl hover:bg-gray-100 transition text-lg"
            >
              Find a coach
            </Link>
            <Link
              href="/auth/register?role=coach"
              className="px-8 py-3.5 bg-gold-500 text-white font-semibold rounded-xl hover:bg-gold-600 transition text-lg"
            >
              Offer coaching
            </Link>
          </div>
        </div>
      </section>

      {/* School badge */}
      <div className="bg-brand-900 text-center py-4">
        <p className="text-brand-200 text-sm font-medium tracking-wide uppercase">
          Official coaching platform for the <span className="text-gold-400 font-bold">AH Patriots</span> Speech &amp; Debate Team
        </p>
      </div>

      {/* How it works */}
      <section className="py-20 bg-white">
        <div className="max-w-6xl mx-auto px-4">
          <h2 className="text-3xl font-bold text-center mb-4">How it works</h2>
          <p className="text-center text-gray-500 mb-14 max-w-xl mx-auto">
            Three simple steps to your next coaching session
          </p>
          <div className="grid md:grid-cols-3 gap-8">
            {[
              { step: '01', title: 'Create your account', body: 'Sign up as a student looking for coaching or as a coach ready to share your expertise with teammates.', icon: '✍️' },
              { step: '02', title: 'Browse coaches', body: 'Filter by event type, view coach bios, and find the right fit for your debate goals.', icon: '🔍' },
              { step: '03', title: 'Book a session', body: 'Pick an open time slot that works for you and confirm your coaching session instantly.', icon: '📅' },
            ].map((item) => (
              <div key={item.step} className="relative p-8 rounded-2xl bg-gray-50 border border-gray-100">
                <span className="absolute top-6 right-6 text-4xl font-black text-gray-100">{item.step}</span>
                <div className="text-3xl mb-4">{item.icon}</div>
                <h3 className="text-lg font-bold mb-2">{item.title}</h3>
                <p className="text-gray-500 text-sm leading-relaxed">{item.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Events */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-6xl mx-auto px-4">
          <h2 className="text-3xl font-bold text-center mb-4">Events we cover</h2>
          <p className="text-center text-gray-500 mb-10">
            Find coaches specializing in your event
          </p>
          <div className="flex flex-wrap gap-3 justify-center">
            {EVENTS.map((e) => (
              <span key={e} className="px-4 py-2 bg-white border border-gray-200 rounded-full text-sm font-medium text-gray-700 shadow-sm hover:border-brand-300 transition">
                {e}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* For coaches */}
      <section className="py-20 bg-white">
        <div className="max-w-6xl mx-auto px-4">
          <div className="grid md:grid-cols-2 gap-16 items-center">
            <div>
              <p className="text-brand-700 font-semibold text-sm uppercase tracking-wide mb-2">For coaches</p>
              <h2 className="text-3xl font-bold mb-4">Share your expertise with the Patriots</h2>
              <p className="text-gray-500 mb-6 leading-relaxed">
                Set your own schedule, manage availability, and connect with motivated students on the team.
                You decide when you&apos;re available — students book around your life.
              </p>
              <ul className="space-y-3 mb-8">
                {[
                  'Create availability slots in minutes',
                  'View your upcoming booked sessions',
                  'Add your event specialties and bio',
                  'Cancel or reschedule with full control',
                ].map((item) => (
                  <li key={item} className="flex items-center gap-3 text-sm text-gray-700">
                    <span className="w-5 h-5 flex items-center justify-center bg-brand-100 text-brand-700 rounded-full text-xs font-bold">✓</span>
                    {item}
                  </li>
                ))}
              </ul>
              <Link href="/auth/register?role=coach" className="inline-block px-6 py-3 bg-brand-700 text-white rounded-xl font-semibold hover:bg-brand-800 transition">
                Join as a coach
              </Link>
            </div>
            <div className="bg-gradient-to-br from-brand-50 to-brand-100 rounded-3xl p-10 border border-brand-200">
              <div className="space-y-4">
                {['Lincoln-Douglas', 'Public Forum', 'Policy'].map((ev) => (
                  <div key={ev} className="bg-white rounded-xl p-4 shadow-sm flex items-center justify-between">
                    <div>
                      <p className="font-semibold text-sm">{ev}</p>
                      <p className="text-xs text-gray-400">Coaching session · 60 min</p>
                    </div>
                    <span className="px-3 py-1 bg-green-100 text-green-700 rounded-full text-xs font-semibold">Open</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* For students */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-6xl mx-auto px-4">
          <div className="grid md:grid-cols-2 gap-16 items-center">
            <div className="bg-gradient-to-br from-gold-50 to-gold-100 rounded-3xl p-10 border border-gold-200 order-2 md:order-1">
              <div className="space-y-4">
                {[
                  { name: 'Sarah M.', event: 'Lincoln-Douglas', rating: '⭐⭐⭐⭐⭐' },
                  { name: 'James K.', event: 'Public Forum', rating: '⭐⭐⭐⭐⭐' },
                  { name: 'Priya L.', event: 'Original Oratory', rating: '⭐⭐⭐⭐⭐' },
                ].map((c) => (
                  <div key={c.name} className="bg-white rounded-xl p-4 shadow-sm flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full bg-brand-100 flex items-center justify-center text-brand-700 font-bold text-sm shrink-0">
                      {c.name.charAt(0)}
                    </div>
                    <div className="flex-1">
                      <p className="font-semibold text-sm">{c.name}</p>
                      <p className="text-xs text-gray-400">{c.event}</p>
                    </div>
                    <span className="text-xs">{c.rating}</span>
                  </div>
                ))}
              </div>
            </div>
            <div className="order-1 md:order-2">
              <p className="text-gold-600 font-semibold text-sm uppercase tracking-wide mb-2">For students</p>
              <h2 className="text-3xl font-bold mb-4">Level up your debate game</h2>
              <p className="text-gray-500 mb-6 leading-relaxed">
                Get personalized coaching from teammates who&apos;ve been in the rounds.
                Work on the specific skills you need to compete at your best.
              </p>
              <ul className="space-y-3 mb-8">
                {[
                  'Browse coaches by event specialty',
                  'Book sessions that fit your schedule',
                  'Add notes for your coach before each session',
                  'Track all your coaching history',
                ].map((item) => (
                  <li key={item} className="flex items-center gap-3 text-sm text-gray-700">
                    <span className="w-5 h-5 flex items-center justify-center bg-gold-100 text-gold-600 rounded-full text-xs font-bold">✓</span>
                    {item}
                  </li>
                ))}
              </ul>
              <Link href="/auth/register?role=student" className="inline-block px-6 py-3 bg-gold-500 text-white rounded-xl font-semibold hover:bg-gold-600 transition">
                Find a coach
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-brand-800 text-white text-center">
        <div className="max-w-2xl mx-auto px-4">
          <div className="text-gold-400 text-4xl mb-4">🏆</div>
          <h2 className="text-4xl font-bold mb-4">Ready to compete at your best?</h2>
          <p className="text-brand-200 mb-8 text-lg">
            Join the AH Patriots coaching platform — it&apos;s free for all team members.
          </p>
          <Link
            href="/auth/register"
            className="inline-block px-10 py-4 bg-gold-500 text-white font-bold text-lg rounded-xl hover:bg-gold-600 transition"
          >
            Create your account
          </Link>
        </div>
      </section>

      <footer className="bg-brand-900 text-brand-300 text-center py-8 text-sm">
        <p className="font-semibold text-white mb-1">American Heritage Schools Palm Beach</p>
        <p>&copy; {new Date().getFullYear()} AH Patriots Speech &amp; Debate · Coaching Platform</p>
      </footer>
    </>
  )
}
