import { NextResponse } from 'next/server';
import { requireSession } from '@/lib/auth/session';
import { deviceSchema } from '@/lib/validators/device';
import { deleteDevice, getDeviceById, updateDevice } from '@/modules/devices/repository';

export async function GET(_: Request, { params }: { params: { id: string } }) {
  const session = await requireSession();
  const device = await getDeviceById(session.user.companyId, params.id);
  if (!device) return NextResponse.json({ error: 'Not found' }, { status: 404 });
  return NextResponse.json(device);
}

export async function PUT(req: Request, { params }: { params: { id: string } }) {
  const session = await requireSession();
  const payload = deviceSchema.parse(await req.json());
  const updated = await updateDevice(session.user.companyId, params.id, payload);
  return NextResponse.json(updated);
}

export async function DELETE(_: Request, { params }: { params: { id: string } }) {
  const session = await requireSession();
  await deleteDevice(session.user.companyId, params.id);
  return NextResponse.json({ ok: true });
}
