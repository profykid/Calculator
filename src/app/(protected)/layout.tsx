import { redirect } from 'next/navigation';
import { getServerSession } from 'next-auth';
import { AppShell } from '@/components/layout/app-shell';
import { authOptions } from '@/lib/auth/config';

export default async function ProtectedLayout({ children }: { children: React.ReactNode }) {
  const session = await getServerSession(authOptions);
  if (!session) redirect('/');

  return <AppShell>{children}</AppShell>;
}
