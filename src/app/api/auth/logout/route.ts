import { NextResponse } from 'next/server'
import { cookieName } from '@/lib/auth'

export const dynamic = 'force-dynamic'

export async function POST() {
  const res = NextResponse.json({ ok: true })
  res.cookies.delete(cookieName())
  return res
}
