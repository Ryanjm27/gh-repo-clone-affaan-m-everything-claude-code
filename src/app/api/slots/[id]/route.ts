import { NextRequest, NextResponse } from 'next/server'
import { getSession } from '@/lib/auth'
import { prisma } from '@/lib/db'

export const dynamic = 'force-dynamic'

export async function DELETE(_req: NextRequest, { params }: { params: { id: string } }) {
  const session = await getSession()
  if (!session || session.role !== 'coach') {
    return NextResponse.json({ error: 'Forbidden' }, { status: 403 })
  }

  const slot = await prisma.slot.findUnique({ where: { id: Number(params.id) } })
  if (!slot) return NextResponse.json({ error: 'Slot not found' }, { status: 404 })
  if (slot.coachId !== session.userId) return NextResponse.json({ error: 'Forbidden' }, { status: 403 })
  if (slot.isBooked) return NextResponse.json({ error: 'Cannot delete a booked slot' }, { status: 409 })

  await prisma.slot.delete({ where: { id: Number(params.id) } })
  return NextResponse.json({ ok: true })
}
