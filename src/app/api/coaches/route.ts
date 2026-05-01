import { NextResponse } from 'next/server'
import { prisma } from '@/lib/db'

export const dynamic = 'force-dynamic'

export async function GET() {
  const coaches = await prisma.user.findMany({
    where: { role: 'coach' },
    select: { id: true, name: true, email: true, bio: true, events: true },
    orderBy: { name: 'asc' },
  })
  return NextResponse.json(coaches.map((c) => ({ ...c, events: JSON.parse(c.events ?? '[]') })))
}
