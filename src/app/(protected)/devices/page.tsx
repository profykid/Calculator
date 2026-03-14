import Link from 'next/link';
import { getServerSession } from 'next-auth';
import { DeviceTable } from '@/components/tables/device-table';
import { Button } from '@/components/ui/button';
import { authOptions } from '@/lib/auth/config';
import { listDevices } from '@/modules/devices/repository';
import { deviceStatus } from '@/lib/utils/status';

export default async function DevicesPage() {
  const session = await getServerSession(authOptions);
  if (!session) return null;

  const devices = await listDevices(session.user.companyId);
  const rows = devices.map((d) => ({
    id: d.id,
    name: d.name,
    type: d.deviceType,
    location: d.location,
    status: deviceStatus(d.inspections)
  }));

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-semibold">Devices</h1>
        <Link href="/devices/new"><Button>New device</Button></Link>
      </div>
      <DeviceTable data={rows} />
    </div>
  );
}
