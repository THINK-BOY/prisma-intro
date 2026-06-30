import 'dotenv/config';
import { PrismaClient } from './generated/prisma/client.js';
import { PrismaPg } from '@prisma/adapter-pg';

const dbUrl = process.env.DATABASE_URL;
if (!dbUrl) {
  console.error('DATABASE_URL is not set. Please set it to your Postgres connection string, for example:\n  postgresql://user:pass@host:5432/dbname');
  process.exit(0);
}

const prisma = new PrismaClient({ adapter: new PrismaPg({ connectionString: dbUrl }) } as any);

async function insertUser(email: string, name: string) {
  const res = await prisma.user.create({
    data: {
      email,
      name,
    },
  });

  console.log(res);
}

void insertUser('admin1@example.com', 'harkirat singh');