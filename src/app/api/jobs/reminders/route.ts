import { NextResponse } from 'next/server';
import { enqueueDailyReminders } from '@/jobs/inspection-reminder/scheduler';

export async function POST(req: Request) {
  const auth = req.headers.get('authorization');
  if (auth !== `Bearer ${process.env.NEXTAUTH_SECRET}`) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  await enqueueDailyReminders();
  return NextResponse.json({ ok: true });
}
