import { NextResponse } from 'next/server';
import { requireSession } from '@/lib/auth/session';
import { deviceSchema } from '@/lib/validators/device';
import { createDevice, listDevices } from '@/modules/devices/repository';

export async function GET(req: Request) {
  const session = await requireSession();
  const search = new URL(req.url).searchParams.get('q') || '';
  const data = await listDevices(session.user.companyId, search);
  return NextResponse.json(data);
}

export async function POST(req: Request) {
  const session = await requireSession();
  const body = await req.json();
  const data = deviceSchema.parse(body);
  const created = await createDevice(session.user.companyId, data);
  return NextResponse.json(created, { status: 201 });
}
