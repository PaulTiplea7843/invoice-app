// prisma/seed.ts
import { PrismaClient } from '@prisma/client';
import * as bcrypt from 'bcrypt';

const prisma = new PrismaClient();

async function main() {
  console.log('Start seeding ...');

  // Hash password
  const saltRounds = 10;
  const password = 'password123';
  const hashedPassword = await bcrypt.hash(password, saltRounds);

  // Create a demo user
  const user = await prisma.user.create({
    data: {
      email: 'user@example.com',
      name: 'Demo User',
      password: hashedPassword,
    },
  });

  console.log(`Created user with id: ${user.id}`);

  // Create some demo invoices for the user
  await prisma.invoice.createMany({
    data: [
      {
        vendor_name: 'Tech Solutions Inc.',
        amount: 1500.0,
        due_date: new Date('2025-10-01'),
        description: 'Q3 Cloud Services',
        userId: user.id,
        paid: false,
      },
      {
        vendor_name: 'Office Supplies Co.',
        amount: 250.75,
        due_date: new Date('2025-09-25'),
        description: 'Stationery and supplies',
        userId: user.id,
        paid: true,
      },
      {
        vendor_name: 'Creative Designs',
        amount: 3200.5,
        due_date: new Date('2025-10-15'),
        description: 'Website redesign project',
        userId: user.id,
        paid: false,
      },
    ],
  });

  console.log('Seeding finished.');
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });