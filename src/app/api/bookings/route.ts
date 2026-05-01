import { NextRequest, NextResponse } from 'next/server'
import { getSession } from '@/lib/auth'
import { prisma } from '@/lib/db'

export const dynamic = 'force-dynamic'

export async function GET() {
  const session = await getSession()
  if (!session) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })

  if (session.role === 'student') {
    const bookings = await prisma.booking.findMany({
      where: { studentId: session.userId, status: 'confirmed' },
      include: {
        slot: { include: { coach: { select: { id: true, name: true } } } },
      },
      orderBy: [{ slot: { date: 'asc' } }, { slot: { startTime: 'asc' } }],
    })
    return NextResponse.json(
      bookings.map((b) => ({
        id: b.id,
        slot_id: b.slotId,
        student_id: b.studentId,
        student_notes: b.studentNotes,
        status: b.status,
        created_at: b.createdAt,
        date: b.slot.date,
        start_time: b.slot.startTime,
        duration: b.slot.duration,
        event_type: b.slot.eventType,
        coach_id: b.slot.coach.id,
        coach_name: b.slot.coach.name,
      }))
    )
  }

  const bookings = await prisma.booking.findMany({
    where: { status: 'confirmed', slot: { coachId: session.userId } },
    include: {
      slot: true,
      student: { select: { id: true, name: true } },
    },
    orderBy: [{ slot: { date: 'asc' } }, { slot: { startTime: 'asc' } }],
  })
  return NextResponse.json(
    bookings.map((b) => ({
      id: b.id,
      slot_id: b.slotId,
      student_id: b.studentId,
      student_name: b.student.name,
      student_notes: b.studentNotes,
      status: b.status,
      created_at: b.createdAt,
      date: b.slot.date,
      start_time: b.slot.startTime,
      duration: b.slot.duration,
      event_type: b.slot.eventType,
      coach_id: session.userId,
    }))
  )
}

export async function POST(req: NextRequest) {
  const session = await getSession()
  if (!session || session.role !== 'student') {
    return NextResponse.json({ error: 'Only students can book sessions' }, { status: 403 })
  }

  const { slot_id, student_notes } = await req.json()
  if (!slot_id) return NextResponse.json({ error: 'slot_id is required' }, { status: 400 })

  const slot = await prisma.slot.findUnique({ where: { id: Number(slot_id) } })
  if (!slot) return NextResponse.json({ error: 'Slot not found' }, { status: 404 })
  if (slot.isBooked) return NextResponse.json({ error: 'Slot already booked' }, { status: 409 })

  const [booking] = await prisma.$transaction([
    prisma.booking.create({
      data: { slotId: Number(slot_id), studentId: session.userId, studentNotes: student_notes ?? null },
      include: { slot: { include: { coach: { select: { id: true, name: true } } } } },
    }),
    prisma.slot.update({ where: { id: Number(slot_id) }, data: { isBooked: true } }),
  ])

  return NextResponse.json({
    id: booking.id,
    slot_id: booking.slotId,
    student_id: booking.studentId,
    student_notes: booking.studentNotes,
    status: booking.status,
    date: booking.slot.date,
    start_time: booking.slot.startTime,
    duration: booking.slot.duration,
    event_type: booking.slot.eventType,
    coach_id: booking.slot.coach.id,
    coach_name: booking.slot.coach.name,
  }, { status: 201 })
}
