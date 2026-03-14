'use client';

import Link from 'next/link';
import { useMemo, useState } from 'react';
import { ColumnDef, flexRender, getCoreRowModel, getSortedRowModel, useReactTable } from '@tanstack/react-table';
import { Input } from '@/components/ui/input';

type DeviceRow = {
  id: string;
  name: string;
  type: string;
  location: string;
  status: string;
};

export function DeviceTable({ data }: { data: DeviceRow[] }) {
  const [sorting, setSorting] = useState<any>([]);
  const [query, setQuery] = useState('');

  const filtered = useMemo(
    () => data.filter((d) => [d.name, d.type, d.location].join(' ').toLowerCase().includes(query.toLowerCase())),
    [data, query]
  );

  const columns: ColumnDef<DeviceRow>[] = [
    { accessorKey: 'name', header: 'Name', cell: ({ row }) => <Link className="text-primary" href={`/devices/${row.original.id}`}>{row.original.name}</Link> },
    { accessorKey: 'type', header: 'Type' },
    { accessorKey: 'location', header: 'Location' },
    { accessorKey: 'status', header: 'Status' }
  ];

  const table = useReactTable({
    data: filtered,
    columns,
    state: { sorting },
    onSortingChange: setSorting,
    getCoreRowModel: getCoreRowModel(),
    getSortedRowModel: getSortedRowModel()
  });

  return (
    <div className="space-y-3">
      <Input placeholder="Search devices" value={query} onChange={(e) => setQuery(e.target.value)} />
      <table className="w-full border-collapse rounded border border-border bg-white text-sm">
        <thead className="bg-muted">
          {table.getHeaderGroups().map((hg) => (
            <tr key={hg.id}>
              {hg.headers.map((header) => (
                <th
                  key={header.id}
                  className="cursor-pointer border-b border-border p-2 text-left"
                  onClick={header.column.getToggleSortingHandler()}
                >
                  {flexRender(header.column.columnDef.header, header.getContext())}
                </th>
              ))}
            </tr>
          ))}
        </thead>
        <tbody>
          {table.getRowModel().rows.map((row) => (
            <tr key={row.id}>
              {row.getVisibleCells().map((cell) => (
                <td key={cell.id} className="border-b border-border p-2">
                  {flexRender(cell.column.columnDef.cell, cell.getContext())}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
      <p className="text-xs text-gray-500">Rows: {filtered.length}</p>
    </div>
  );
}
