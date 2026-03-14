import { NextResponse } from 'next/server';
import { randomUUID } from 'crypto';
import { requireSession } from '@/lib/auth/session';
import { uploadFileToS3 } from '@/services/storage/s3';

export async function POST(req: Request) {
  await requireSession();
  const form = await req.formData();
  const file = form.get('file') as File | null;

  if (!file) return NextResponse.json({ error: 'Missing file' }, { status: 400 });

  const buffer = Buffer.from(await file.arrayBuffer());
  const key = `inspection-photos/${randomUUID()}-${file.name}`;
  const url = await uploadFileToS3(buffer, key, file.type || 'application/octet-stream');

  return NextResponse.json({ url });
}
