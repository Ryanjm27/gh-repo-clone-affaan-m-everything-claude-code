import { NextRequest, NextResponse } from 'next/server'
import { prisma } from '@/lib/db'

export const dynamic = 'force-dynamic'

export async function GET(_req: NextRequest, { params }: { params: { id: string } }) {
  const coach = await prisma.user.findFirst({
    where: { id: Number(params.id), role: 'coach' },
    select: { id: true, name: true, email: true, bio: true, events: true },
  })
  if (!coach) return NextResponse.json({ error: 'Coach not found' }, { status: 404 })

  const today = new Date().toISOString().split('T')[0]
  const slots = await prisma.slot.findMany({
    where: { coachId: Number(params.id), isBooked: false, date: { gte: today } },
    orderBy: [{ date: 'asc' }, { startTime: 'asc' }],
  })

  return NextResponse.json({
    ...coach,
    events: JSON.parse(coach.events ?? '[]'),
    slots: slots.map((s) => ({
      id: s.id,
      date: s.date,
      start_time: s.startTime,
      duration: s.duration,
      event_type: s.eventType,
      notes: s.notes,
      is_booked: 0,
      coach_name: coach.name,
    })),
  })
}
