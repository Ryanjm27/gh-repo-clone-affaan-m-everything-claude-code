import { SignJWT, jwtVerify } from 'jose'
import { cookies } from 'next/headers'
import type { AuthPayload } from '@/types'

const SECRET = new TextEncoder().encode(
  process.env.JWT_SECRET ?? 'debate-coaching-secret-change-in-production'
)
const COOKIE = 'dc_token'

export async function signToken(payload: AuthPayload): Promise<string> {
  return new SignJWT({ ...payload })
    .setProtectedHeader({ alg: 'HS256' })
    .setExpirationTime('7d')
    .sign(SECRET)
}

export async function verifyToken(token: string): Promise<AuthPayload | null> {
  try {
    const { payload } = await jwtVerify(token, SECRET)
    return payload as unknown as AuthPayload
  } catch {
    return null
  }
}

export async function getSession(): Promise<AuthPayload | null> {
  const cookieStore = cookies()
  const token = cookieStore.get(COOKIE)?.value
  if (!token) return null
  return verifyToken(token)
}

export function cookieName(): string {
  return COOKIE
}
