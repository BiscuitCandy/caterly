// scripts/seed-users.ts
import 'dotenv/config';
import { PrismaClient, ROLE } from '@prisma/client';
import { PrismaPg } from '@prisma/adapter-pg';

const adapter = new PrismaPg({
  connectionString: process.env.DATABASE_URL!,
});

const prisma = new PrismaClient({ adapter });

async function main() {
  // Example: seed users
  await prisma.user.createMany({
    data: [
      { email: 'alice@example.com', 
      	firstName: 'Alice',
      	lastName: 'A',
      	phoneNo: '963',
      	hashWord: 'AAlice' },
      { email: 'bob@example.com', 
      	firstName: 'Bob',
      	lastName: 'B',
      	phoneNo: '147',
      	hashWord: 'BBob' },
      { email: 'adminn@example.com', 
      	firstName: 'Admin',
      	lastName: 'N',
      	phoneNo: '14157',
      	hashWord: 'AAdmin',
        role: ROLE.ADMIN },
    ],
    skipDuplicates: true, // optional, avoid errors if rerun
  });

  const allUsers = await prisma.user.findMany();
  console.log('Seeded users:', allUsers);
  console.log('Seed complete');
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
