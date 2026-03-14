import { prisma } from '@/lib/db/prisma';

export async function createInspection(companyId: string, data: {
  deviceId: string;
  type: string;
  lastDate: Date;
  nextDate: Date;
  photoUrls: string[];
}) {
  const device = await prisma.device.findFirst({ where: { id: data.deviceId, companyId } });
  if (!device) throw new Error('Device not found');

  return prisma.inspection.create({
    data: {
      deviceId: data.deviceId,
      type: data.type,
      lastDate: data.lastDate,
      nextDate: data.nextDate,
      photos: {
        createMany: {
          data: data.photoUrls.map((url) => ({ url }))
        }
      }
    }
  });
}
