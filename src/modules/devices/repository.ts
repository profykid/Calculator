import { Prisma } from '@prisma/client';
import { prisma } from '@/lib/db/prisma';

export async function listDevices(companyId: string, search = '') {
  return prisma.device.findMany({
    where: {
      companyId,
      OR: search
        ? [
            { name: { contains: search, mode: 'insensitive' } },
            { inventoryNumber: { contains: search, mode: 'insensitive' } },
            { location: { contains: search, mode: 'insensitive' } }
          ]
        : undefined
    },
    include: { inspections: true },
    orderBy: { createdAt: 'desc' }
  });
}

export async function getDeviceById(companyId: string, id: string) {
  return prisma.device.findFirst({
    where: { id, companyId },
    include: { inspections: { include: { photos: true }, orderBy: { createdAt: 'desc' } } }
  });
}

export async function createDevice(companyId: string, data: Prisma.DeviceUncheckedCreateInput) {
  return prisma.device.create({ data: { ...data, companyId } });
}

export async function updateDevice(companyId: string, id: string, data: Prisma.DeviceUpdateInput) {
  const existing = await prisma.device.findFirst({ where: { id, companyId } });
  if (!existing) throw new Error('Device not found');
  return prisma.device.update({ where: { id }, data });
}

export async function deleteDevice(companyId: string, id: string) {
  const existing = await prisma.device.findFirst({ where: { id, companyId } });
  if (!existing) throw new Error('Device not found');
  return prisma.device.delete({ where: { id } });
}
