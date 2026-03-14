import { getServerSession } from 'next-auth';
import { Card } from '@/components/ui/card';
import { authOptions } from '@/lib/auth/config';
import { prisma } from '@/lib/db/prisma';
import { inspectionStatus } from '@/lib/utils/status';

export default async function DashboardPage() {
  const session = await getServerSession(authOptions);
  if (!session) return null;

  const devices = await prisma.device.findMany({
    where: { companyId: session.user.companyId },
    include: { inspections: true }
  });

  const inspections = devices.flatMap((d) => d.inspections);
  const expired = inspections.filter((i) => inspectionStatus(i.nextDate) === 'EXPIRED').length;
  const expiringSoon = inspections.filter((i) => inspectionStatus(i.nextDate) === 'EXPIRING_SOON').length;

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-semibold">Dashboard</h1>
      <div className="grid gap-4 md:grid-cols-3">
        <Card title="Expired inspections" value={expired} />
        <Card title="Expiring soon (30 days)" value={expiringSoon} />
        <Card title="Total devices" value={devices.length} />
      </div>
    </div>
  );
}
