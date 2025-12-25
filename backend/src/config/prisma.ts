import { PrismaClient } from '@prisma/client'

//Prisma client - database connection
export const prisma = new PrismaClient({
  log: ['query', 'error', 'warn'], //see SQL queries in console
})

//Gracefully disconnect when app closes
process.on('beforeExit', async () => {
  await prisma.$disconnect()
  console.log('prisma disconnected')
})
