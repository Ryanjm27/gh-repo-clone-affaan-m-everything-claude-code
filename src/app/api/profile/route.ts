import { NextRequest, NextResponse } from 'next/server'
import { getSession } from '@/lib/auth'
import { prisma } from '@/lib/db'

export const dynamic = 'force-dynamic'

export async function PATCH(req: NextRequest) {
  const session = await getSession()
  if (!session) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })

  const { bio, events } = await req.json()

  const user = await prisma.user.update({
    where: { id: session.userId },
    data: { bio: bio ?? null, events: JSON.stringify(Array.isArray(events) ? events : []) },
    select: { id: true, name: true, email: true, role: true, bio: true, events: true },
  })

  return NextResponse.json({ ...user, events: JSON.parse(user.events ?? '[]') })
}
