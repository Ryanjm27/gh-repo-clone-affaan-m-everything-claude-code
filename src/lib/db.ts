import { PrismaClient } from '@/generated/prisma/client'
import { PrismaLibSql } from '@prisma/adapter-libsql'
import path from 'path'
import fs from 'fs'

const DATA_DIR = path.join(process.cwd(), 'data')

function createPrisma() {
  if (!fs.existsSync(DATA_DIR)) {
    fs.mkdirSync(DATA_DIR, { recursive: true })
  }
  const dbUrl = `file:${path.join(DATA_DIR, 'debate.db')}`
  const adapter = new PrismaLibSql({ url: dbUrl })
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
