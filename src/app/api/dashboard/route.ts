import { NextResponse } from 'next/server';
import { requireSession } from '@/lib/auth/session';
import { prisma } from '@/lib/db/prisma';
import { inspectionStatus } from '@/lib/utils/status';

export async function GET() {
  const session = await requireSession();
  const devices = await prisma.device.findMany({
    where: { companyId: session.user.companyId },
    include: { inspections: true }
  });

  const inspections = devices.flatMap((d) => d.inspections);
  const expired = inspections.filter((i) => inspectionStatus(i.nextDate) === 'EXPIRED').length;
  const expiringSoon = inspections.filter((i) => inspectionStatus(i.nextDate) === 'EXPIRING_SOON').length;

  return NextResponse.json({
    expired,
    expiringSoon,
    totalDevices: devices.length
  });
}
