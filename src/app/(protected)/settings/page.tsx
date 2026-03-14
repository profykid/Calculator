import { getServerSession } from 'next-auth';
import { authOptions } from '@/lib/auth/config';
import { getCompanyById } from '@/modules/companies/queries';

export default async function SettingsPage() {
  const session = await getServerSession(authOptions);
  if (!session) return null;

  const company = await getCompanyById(session.user.companyId);

  return (
    <div className="space-y-4">
      <h1 className="text-2xl font-semibold">Settings</h1>
      <div className="rounded border border-border bg-white p-4 text-sm">
        <p><b>Company:</b> {company?.name}</p>
        <p><b>Plan:</b> {company?.subscriptionPlan}</p>
        <p><b>Max devices:</b> {company?.maxDevices}</p>
      </div>
    </div>
  );
}
