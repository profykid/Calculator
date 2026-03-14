import Image from 'next/image';
import { notFound } from 'next/navigation';
import { getServerSession } from 'next-auth';
import { InspectionForm } from '@/components/forms/inspection-form';
import { authOptions } from '@/lib/auth/config';
import { getDeviceById } from '@/modules/devices/repository';
import { generateDeviceQrCode } from '@/services/qr/generate';
import { inspectionStatus } from '@/lib/utils/status';

export default async function DeviceDetailPage({ params }: { params: { id: string } }) {
  const session = await getServerSession(authOptions);
  if (!session) return null;

  const device = await getDeviceById(session.user.companyId, params.id);
  if (!device) notFound();

  const qr = await generateDeviceQrCode(`${process.env.NEXTAUTH_URL}/devices/${device.id}`);

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-semibold">{device.name}</h1>
      <div className="grid gap-6 md:grid-cols-[1fr_260px]">
        <div className="space-y-4">
          <div className="rounded border border-border bg-white p-4 text-sm">
            <p><b>Inventory:</b> {device.inventoryNumber}</p>
            <p><b>Type:</b> {device.deviceType}</p>
            <p><b>Location:</b> {device.location}</p>
          </div>

          <InspectionForm deviceId={device.id} />

          <div className="rounded border border-border bg-white p-4">
            <h2 className="mb-2 font-semibold">Inspection history</h2>
            <ul className="space-y-2 text-sm">
              {device.inspections.map((i) => (
                <li key={i.id} className="rounded border border-border p-2">
                  {i.type} | next: {new Date(i.nextDate).toLocaleDateString()} | status: {inspectionStatus(i.nextDate)}
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="rounded border border-border bg-white p-4">
          <h2 className="mb-3 font-semibold">QR code</h2>
          <Image src={qr} alt="QR code" width={220} height={220} />
        </div>
      </div>
    </div>
  );
}
