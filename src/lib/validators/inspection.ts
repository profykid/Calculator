import { z } from 'zod';

export const inspectionSchema = z.object({
  deviceId: z.string().cuid(),
  type: z.string().min(2),
  lastDate: z.string(),
  nextDate: z.string(),
  photoUrls: z.array(z.string().url()).optional().default([])
});
