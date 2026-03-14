'use client';

import { useRouter } from 'next/navigation';
import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';

export function DeviceForm() {
  const router = useRouter();
  const [form, setForm] = useState({ name: '', inventoryNumber: '', deviceType: 'TOOL', location: '' });

  async function submit() {
    const res = await fetch('/api/devices', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(form)
    });

    if (res.ok) router.push('/devices');
  }

  return (
    <div className="space-y-3 rounded border border-border bg-white p-4">
      <Input placeholder="Name" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} />
      <Input
        placeholder="Inventory number"
        value={form.inventoryNumber}
        onChange={(e) => setForm({ ...form, inventoryNumber: e.target.value })}
      />
      <select
        className="w-full rounded border border-border px-3 py-2"
        value={form.deviceType}
        onChange={(e) => setForm({ ...form, deviceType: e.target.value })}
      >
        <option value="TOOL">Tool</option>
        <option value="VEHICLE">Vehicle</option>
        <option value="MACHINE">Machine</option>
      </select>
      <Input placeholder="Location" value={form.location} onChange={(e) => setForm({ ...form, location: e.target.value })} />
      <Button onClick={submit}>Create device</Button>
    </div>
  );
}
