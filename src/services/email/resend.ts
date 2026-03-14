import { Resend } from 'resend';

const resend = new Resend(process.env.RESEND_API_KEY);

export async function sendInspectionReminder(input: {
  to: string;
  companyName: string;
  deviceName: string;
  inspectionType: string;
  dueDate: string;
}) {
  if (!process.env.RESEND_API_KEY) return;

  await resend.emails.send({
    from: process.env.EMAIL_FROM || 'Pruefer <noreply@example.com>',
    to: input.to,
    subject: `[Prüfer] Inspection Reminder: ${input.deviceName}`,
    html: `<p>Hallo,</p>
      <p>bei <strong>${input.companyName}</strong> steht eine Prüfung an.</p>
      <p>Gerät: ${input.deviceName}<br/>Prüfung: ${input.inspectionType}<br/>Fällig: ${input.dueDate}</p>`
  });
}
