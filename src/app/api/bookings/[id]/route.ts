import { NextRequest, NextResponse } from 'next/server'
import { getSession } from '@/lib/auth'
import { prisma } from '@/lib/db'

export const dynamic = 'force-dynamic'

export async function DELETE(_req: NextRequest, { params }: { params: { id: string } }) {
  const session = await getSession()
  if (!session) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })

  const booking = await prisma.booking.findUnique({
    where: { id: Number(params.id) },
    include: { slot: { select: { id: true, coachId: true } } },
  })
  if (!booking) return NextResponse.json({ error: 'Booking not found' }, { status: 404 })

  const isOwner =
    (session.role === 'student' && booking.studentId === session.userId) ||
    (session.role === 'coach' && booking.slot.coachId === session.userId)

  if (!isOwner) return NextResponse.json({ error: 'Forbidden' }, { status: 403 })

  await prisma.$transaction([
    prisma.booking.update({ where: { id: Number(params.id) }, data: { status: 'cancelled' } }),
    prisma.slot.update({ where: { id: booking.slot.id }, data: { isBooked: false } }),
  ])

  return NextResponse.json({ ok: true })
}
