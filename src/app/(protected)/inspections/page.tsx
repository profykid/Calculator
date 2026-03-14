import { getServerSession } from 'next-auth';
import { authOptions } from '@/lib/auth/config';
import { prisma } from '@/lib/db/prisma';
import { inspectionStatus } from '@/lib/utils/status';

export default async function InspectionsPage() {
  const session = await getServerSession(authOptions);
  if (!session) return null;

  const inspections = await prisma.inspection.findMany({
    where: { device: { companyId: session.user.companyId } },
    include: { device: true },
    orderBy: { nextDate: 'asc' }
  });

  return (
    <div className="space-y-4">
      <h1 className="text-2xl font-semibold">Inspections</h1>
      <div className="rounded border border-border bg-white">
        {inspections.map((i) => (
          <div key={i.id} className="flex items-center justify-between border-b border-border p-3 text-sm">
            <span>{i.device.name} · {i.type}</span>
            <span>{new Date(i.nextDate).toLocaleDateString()} · {inspectionStatus(i.nextDate)}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
