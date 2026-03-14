'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { cn } from '@/lib/utils/cn';

const items = [
  { href: '/dashboard', label: 'Dashboard' },
  { href: '/devices', label: 'Devices' },
  { href: '/inspections', label: 'Inspections' },
  { href: '/settings', label: 'Settings' }
];

export function Sidebar() {
  const pathname = usePathname();

  return (
    <aside className="w-64 border-r border-border bg-white p-4">
      <h1 className="mb-8 text-xl font-semibold">Prüfer</h1>
      <nav className="space-y-2">
        {items.map((item) => (
          <Link
            className={cn(
              'block rounded px-3 py-2 text-sm',
              pathname.startsWith(item.href) ? 'bg-primary text-white' : 'hover:bg-muted'
            )}
            href={item.href}
            key={item.href}
          >
            {item.label}
          </Link>
        ))}
      </nav>
    </aside>
  );
}
