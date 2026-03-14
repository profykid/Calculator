import { z } from 'zod';

export const deviceSchema = z.object({
  name: z.string().min(2),
  inventoryNumber: z.string().min(2),
  deviceType: z.enum(['TOOL', 'VEHICLE', 'MACHINE']),
  location: z.string().min(2)
});
