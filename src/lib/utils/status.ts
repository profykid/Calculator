import { Inspection } from '@prisma/client';

export type Status = 'OK' | 'EXPIRING_SOON' | 'EXPIRED';

export function inspectionStatus(nextDate: Date): Status {
  const today = new Date();
  const in30Days = new Date();
  in30Days.setDate(today.getDate() + 30);

  if (nextDate < today) return 'EXPIRED';
  if (nextDate < in30Days) return 'EXPIRING_SOON';
  return 'OK';
}

export function deviceStatus(inspections: Inspection[]): Status {
  const statuses = inspections.map((i) => inspectionStatus(i.nextDate));
  if (statuses.includes('EXPIRED')) return 'EXPIRED';
  if (statuses.includes('EXPIRING_SOON')) return 'EXPIRING_SOON';
  return 'OK';
}
