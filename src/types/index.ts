export type Role = 'coach' | 'student'

export interface User {
  id: number
  name: string
  email: string
  role: Role
  bio: string | null
  events: string[] // debate event specialties
  created_at: string
}

export interface Slot {
  id: number
  coach_id: number
  coach_name: string
  date: string        // YYYY-MM-DD
  start_time: string  // HH:MM
  duration: number    // minutes
  event_type: string | null
  notes: string | null
  is_booked: boolean
  created_at: string
}

export interface Booking {
  id: number
  slot_id: number
  student_id: number
  student_name: string
  student_notes: string | null
  status: 'confirmed' | 'cancelled'
  created_at: string
  // joined fields
  date: string
  start_time: string
  duration: number
  event_type: string | null
  coach_id: number
  coach_name: string
}

export interface AuthPayload {
  userId: number
  email: string
  role: Role
  name: string
}
