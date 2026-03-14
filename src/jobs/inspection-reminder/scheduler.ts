import { prisma } from '@/lib/db/prisma';
import { reminderQueue } from './queue';
import { inspectionStatus } from '@/lib/utils/status';

export async function enqueueDailyReminders() {
  const inspections = await prisma.inspection.findMany({
    include: { device: { include: { company: { include: { users: true } } } } }
  });

  const today = new Date();

  for (const inspection of inspections) {
    const diff = Math.ceil((inspection.nextDate.getTime() - today.getTime()) / (1000 * 60 * 60 * 24));
    const status = inspectionStatus(inspection.nextDate);

    if ([30, 7].includes(diff) || status === 'EXPIRED') {
      for (const user of inspection.device.company.users) {
        await reminderQueue.add('send-reminder', {
          to: user.email,
          companyName: inspection.device.company.name,
          deviceName: inspection.device.name,
          inspectionType: inspection.type,
          dueDate: inspection.nextDate.toLocaleDateString('de-DE')
        });
      }
    }
  }
}
