import { ReactNode } from 'react';

export function Card({ title, value }: { title: string; value: ReactNode }) {
  return (
    <div className="rounded border border-border bg-card p-4">
      <p className="text-sm text-gray-500">{title}</p>
      <p className="mt-2 text-2xl font-semibold">{value}</p>
    </div>
  );
}
