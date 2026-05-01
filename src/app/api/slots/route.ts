import { NextRequest, NextResponse } from 'next/server'
import { getSession } from '@/lib/auth'
import { prisma } from '@/lib/db'

export const dynamic = 'force-dynamic'

export async function GET(req: NextRequest) {
  const session = await getSession()
  if (!session) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })

  const { searchParams } = new URL(req.url)
  const coachId = searchParams.get('coachId')

  if (session.role === 'coach') {
    const slots = await prisma.slot.findMany({
      where: { coachId: session.userId },
      orderBy: [{ date: 'asc' }, { startTime: 'asc' }],
      include: {
        bookings: {
          where: { status: 'confirmed' },
          include: { student: { select: { id: true, name: true } } },
          take: 1,
        },
      },
    })
    return NextResponse.json(
      slots.map((s) => {
        const booking = s.bookings[0]
        return {
          id: s.id,
          date: s.date,
          start_time: s.startTime,
          duration: s.duration,
          event_type: s.eventType,
          notes: s.notes,
          is_booked: s.isBooked ? 1 : 0,
          created_at: s.createdAt,
          coach_name: session.name,
          student_name: booking?.student.name ?? null,
          booking_id: booking?.id ?? null,
          booking_notes: booking?.studentNotes ?? null,
        }
      })
    )
  }

  const today = new Date().toISOString().split('T')[0]
  const where = coachId
    ? { isBooked: false, date: { gte: today }, coachId: Number(coachId) }
    : { isBooked: false, date: { gte: today } }

  const slots = await prisma.slot.findMany({
    where,
    orderBy: [{ date: 'asc' }, { startTime: 'asc' }],
    include: { coach: { select: { name: true } } },
  })
  return NextResponse.json(slots.map((s) => ({
    id: s.id,
    date: s.date,
    start_time: s.startTime,
    duration: s.duration,
    event_type: s.eventType,
    notes: s.notes,
    is_booked: s.isBooked ? 1 : 0,
    created_at: s.createdAt,
    coach_name: s.coach.name,
    coachId: s.coachId,
  })))
}

export async function POST(req: NextRequest) {
  const session = await getSession()
  if (!session || session.role !== 'coach') {
    return NextResponse.json({ error: 'Forbidden' }, { status: 403 })
  }

  const { date, start_time, duration, event_type, notes } = await req.json()
  if (!date || !start_time || !duration) {
    return NextResponse.json({ error: 'date, start_time, and duration are required' }, { status: 400 })
  }

  const slot = await prisma.slot.create({
    data: {
      coachId: session.userId,
      date,
      startTime: start_time,
      duration: Number(duration),
      eventType: event_type ?? null,
      notes: notes ?? null,
    },
  })

  return NextResponse.json({
    id: slot.id,
    date: slot.date,
    start_time: slot.startTime,
    duration: slot.duration,
    event_type: slot.eventType,
    notes: slot.notes,
    is_booked: 0,
    created_at: slot.createdAt,
    coach_name: session.name,
  }, { status: 201 })
}
