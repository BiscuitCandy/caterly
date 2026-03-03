// scripts/connect.ts
import { PrismaClient } from '../generated/client';
import { PrismaPg } from '@prisma/adapter-pg';

const adapter = new PrismaPg({
  connectionString: process.env.DATABASE_URL,
});

const prisma = new PrismaClient({
  adapter,
});

async function main() {
  const firstUser = await prisma.user.findFirst();
  console.log(firstUser);
}

main()
  .catch(console.error)
  .finally(async () => {
    await prisma.$disconnect();
  });
