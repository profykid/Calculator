import { Worker } from 'bullmq';
import IORedis from 'ioredis';
import { sendInspectionReminder } from '@/services/email/resend';

const connection = new IORedis(process.env.REDIS_URL || 'redis://localhost:6379', {
  maxRetriesPerRequest: null
});

new Worker(
  'inspection-reminders',
  async (job) => {
    await sendInspectionReminder(job.data);
  },
  { connection }
);

console.log('Inspection reminder worker started');
