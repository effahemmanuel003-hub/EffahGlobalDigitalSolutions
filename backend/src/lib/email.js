import { Resend } from 'resend';

const resend = process.env.RESEND_API_KEY
  ? new Resend(process.env.RESEND_API_KEY)
  : null;

export async function sendEmail({ to, subject, text }) {
  if (!resend) {
    return { skipped: true, reason: 'RESEND_API_KEY not set' };
  }
  const from = process.env.EMAIL_FROM || 'Effah Global <onboarding@resend.dev>';
  try {
    const { data, error } = await resend.emails.send({ from, to, subject, text });
    if (error) return { error };
    return { data };
  } catch (err) {
    return { error: err.message };
  }
}
