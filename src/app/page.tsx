import Link from 'next/link'
import Navbar from '@/components/Navbar'

const EVENTS = [
  'Lincoln-Douglas', 'Policy', 'Public Forum', 'Congressional',
  'Extemporaneous', 'Original Oratory', 'Impromptu', 'IPDA',
]

export default function Home() {
  return (
    <>
      <Navbar />

      {/* Hero */}
      <section className="bg-gradient-to-br from-blue-900 via-blue-800 to-indigo-900 text-white">
        <div className="max-w-6xl mx-auto px-4 py-24 text-center">
          <div className="inline-flex items-center gap-2 bg-blue-700/50 border border-blue-500/40 rounded-full px-4 py-1.5 text-sm font-medium mb-6">
            <span className="w-2 h-2 bg-green-400 rounded-full"></span>
            Now open for sign-ups
          </div>
          <h1 className="text-5xl sm:text-6xl font-extrabold tracking-tight mb-6 leading-tight">
            Level up your<br />
            <span className="text-blue-300">debate game</span>
          </h1>
          <p className="text-xl text-blue-200 max-w-2xl mx-auto mb-10">
            Connect with experienced speech &amp; debate coaches for personalized one-on-one sessions.
            Build better arguments, sharper delivery, and more confident rounds.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              href="/auth/register?role=student"
              className="px-8 py-3.5 bg-white text-blue-900 font-semibold rounded-xl hover:bg-blue-50 transition text-lg"
            >
              Find a coach
            </Link>
            <Link
              href="/auth/register?role=coach"
              className="px-8 py-3.5 bg-blue-700/60 border border-blue-400/40 text-white font-semibold rounded-xl hover:bg-blue-700 transition text-lg"
            >
              Become a coach
            </Link>
          </div>
        </div>
      </section>

      {/* How it works */}
      <section className="py-20 bg-white">
        <div className="max-w-6xl mx-auto px-4">
          <h2 className="text-3xl font-bold text-center mb-4">How it works</h2>
          <p className="text-center text-gray-500 mb-14 max-w-xl mx-auto">
            Three simple steps to your next coaching session
          </p>
          <div className="grid md:grid-cols-3 gap-8">
            {[
              { step: '01', title: 'Create your account', body: 'Sign up as a student looking for coaching or as a coach ready to share your expertise.', icon: '✍️' },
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
              <span key={e} className="px-4 py-2 bg-white border border-gray-200 rounded-full text-sm font-medium text-gray-700 shadow-sm">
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
              <h2 className="text-3xl font-bold mb-4">For coaches</h2>
              <p className="text-gray-500 mb-6 leading-relaxed">
                Set your own schedule, manage availability, and connect with motivated students.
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
                    <span className="w-5 h-5 flex items-center justify-center bg-blue-100 text-blue-700 rounded-full text-xs font-bold">✓</span>
                    {item}
                  </li>
                ))}
              </ul>
              <Link href="/auth/register?role=coach" className="inline-block px-6 py-3 bg-blue-700 text-white rounded-xl font-semibold hover:bg-blue-800 transition">
                Join as a coach
              </Link>
            </div>
            <div className="bg-gradient-to-br from-blue-50 to-indigo-50 rounded-3xl p-10 border border-blue-100">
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

      {/* CTA */}
      <section className="py-20 bg-blue-900 text-white text-center">
        <div className="max-w-2xl mx-auto px-4">
          <h2 className="text-4xl font-bold mb-4">Ready to start?</h2>
          <p className="text-blue-200 mb-8 text-lg">Join DebateCoach today — it&apos;s free to sign up.</p>
          <Link
            href="/auth/register"
            className="inline-block px-10 py-4 bg-white text-blue-900 font-bold text-lg rounded-xl hover:bg-blue-50 transition"
          >
            Create your account
          </Link>
        </div>
      </section>

      <footer className="bg-gray-900 text-gray-400 text-center py-8 text-sm">
        &copy; {new Date().getFullYear()} DebateCoach. Built for speech &amp; debate students and coaches.
      </footer>
    </>
  )
}
