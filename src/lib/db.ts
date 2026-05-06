import { PrismaClient } from '@/generated/prisma/client'
import { PrismaLibSql } from '@prisma/adapter-libsql'

function createPrisma() {
  const url = process.env.DATABASE_URL
  if (!url) throw new Error('DATABASE_URL is not set')

  const authToken = process.env.DATABASE_AUTH_TOKEN

  const adapter = new PrismaLibSql({ url, authToken })
  return new PrismaClient({ adapter } as never)
}

declare global {
  // eslint-disable-next-line no-var
  var prisma: ReturnType<typeof createPrisma> | undefined
}

export const prisma = globalThis.prisma ?? createPrisma()

if (process.env.NODE_ENV !== 'production') {
  globalThis.prisma = prisma
}
