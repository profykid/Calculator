import { NextResponse } from 'next/server';
import { requireSession } from '@/lib/auth/session';
import { inspectionSchema } from '@/lib/validators/inspection';
import { createInspection } from '@/modules/inspections/repository';

export async function POST(req: Request) {
  const session = await requireSession();
  const parsed = inspectionSchema.parse(await req.json());

  const inspection = await createInspection(session.user.companyId, {
    ...parsed,
    lastDate: new Date(parsed.lastDate),
    nextDate: new Date(parsed.nextDate)
  });

  return NextResponse.json(inspection, { status: 201 });
}
