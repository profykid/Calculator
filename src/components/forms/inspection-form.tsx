'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';

export function InspectionForm({ deviceId }: { deviceId: string }) {
  const [type, setType] = useState('DGUV');
  const [lastDate, setLastDate] = useState('');
  const [nextDate, setNextDate] = useState('');

  async function submit() {
    await fetch('/api/inspections', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ deviceId, type, lastDate, nextDate, photoUrls: [] })
    });
    window.location.reload();
  }

  return (
    <div className="space-y-2 rounded border border-border bg-white p-4">
      <Input value={type} onChange={(e) => setType(e.target.value)} placeholder="Inspection type" />
      <Input type="date" value={lastDate} onChange={(e) => setLastDate(e.target.value)} />
      <Input type="date" value={nextDate} onChange={(e) => setNextDate(e.target.value)} />
      <Button onClick={submit}>Add inspection</Button>
    </div>
  );
}
