import bcrypt from 'bcryptjs';
import { PrismaClient, DeviceType, UserRole } from '@prisma/client';

const prisma = new PrismaClient();

async function main() {
  const company = await prisma.company.upsert({
    where: { id: 'seed-company' },
    update: {},
    create: {
      id: 'seed-company',
      name: 'Demo Industrie GmbH',
      subscriptionPlan: 'starter',
      maxDevices: 50
    }
  });

  const password = await bcrypt.hash('demo1234', 10);
  const user = await prisma.user.upsert({
    where: { email: 'admin@pruefer.app' },
    update: {},
    create: {
      email: 'admin@pruefer.app',
      password,
      role: UserRole.ADMIN,
      companyId: company.id
    }
  });

  await prisma.device.create({
    data: {
      name: 'Hydraulikpresse 2000',
      inventoryNumber: 'M-1001',
      deviceType: DeviceType.MACHINE,
      location: 'Werk 1',
      companyId: company.id,
      inspections: {
        create: {
          type: 'TÜV',
          lastDate: new Date(),
          nextDate: new Date(Date.now() + 1000 * 60 * 60 * 24 * 25)
        }
      }
    }
  });

  console.log('Seeded user:', user.email, 'password: demo1234');
}

main().finally(() => prisma.$disconnect());
