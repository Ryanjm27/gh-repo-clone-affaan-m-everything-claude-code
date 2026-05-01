import { NextRequest, NextResponse } from 'next/server'
import bcrypt from 'bcryptjs'
import { prisma } from '@/lib/db'
import { signToken, cookieName } from '@/lib/auth'
import type { Role } from '@/types'

export const dynamic = 'force-dynamic'

export async function POST(req: NextRequest) {
  const { name, email, password, role, bio, events } = await req.json()

  if (!name || !email || !password || !role) {
    return NextResponse.json({ error: 'Missing required fields' }, { status: 400 })
  }
  if (!['coach', 'student'].includes(role)) {
    return NextResponse.json({ error: 'Invalid role' }, { status: 400 })
  }

  const existing = await prisma.user.findUnique({ where: { email } })
  if (existing) {
    return NextResponse.json({ error: 'Email already registered' }, { status: 409 })
  }

  const passwordHash = await bcrypt.hash(password, 10)
  const eventsJson = JSON.stringify(Array.isArray(events) ? events : [])

  const user = await prisma.user.create({
    data: { name, email, passwordHash, role, bio: bio ?? null, events: eventsJson },
  })

  const token = await signToken({ userId: user.id, email: user.email, role: user.role as Role, name: user.name })

  const res = NextResponse.json({ id: user.id, name: user.name, email: user.email, role: user.role }, { status: 201 })
  res.cookies.set(cookieName(), token, { httpOnly: true, sameSite: 'lax', maxAge: 60 * 60 * 24 * 7, path: '/' })
  return res
}
