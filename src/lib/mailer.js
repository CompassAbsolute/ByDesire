import 'server-only';
import { ADMIN_HOST } from './adminHost';
import { EMAIL_LOGO } from './emailLogo';
import { confirmationEmail, newLeadEmail, reminderEmail } from './emails';
import { getContent } from './siteContent';
import { supabase } from './supabase';

const studio = () => (process.env.LEADS_EMAIL || '').split(',').map((s) => s.trim()).filter(Boolean);
const adminUrl = () => ADMIN_HOST && `${process.env.NODE_ENV === 'development' ? 'http' : 'https'}://${ADMIN_HOST}/`;
const DAY_MS = 24 * 60 * 60 * 1000;

async function send(to, mail, replyTo) {
  const { RESEND_API_KEY: key, EMAIL_FROM: from } = process.env;
  if (!key || !from || !studio().length) throw new Error('RESEND_API_KEY, EMAIL_FROM or LEADS_EMAIL is not set');
  const res = await fetch('https://api.resend.com/emails', {
    method: 'POST',
    cache: 'no-store',
    signal: AbortSignal.timeout(8_000),
    headers: { Authorization: `Bearer ${key}`, 'Content-Type': 'application/json' },
    body: JSON.stringify({
      from,
      to,
      reply_to: replyTo,
      ...mail,
      attachments: [{ filename: 'logo.png', content: EMAIL_LOGO, content_id: 'logo' }],
    }),
  });
  // Status and error name only: the message can repeat the visitor's address into the logs
  if (!res.ok) throw new Error(`Resend ${res.status} ${(await res.json().catch(() => ({}))).name ?? ''}`);
}

async function confirm(lead) {
  // One a day per address, so the form cannot be used to flood someone's inbox
  const since = new Date(Date.now() - DAY_MS).toISOString();
  const recent = await supabase(
    `/rest/v1/leads?select=id&email=eq.${encodeURIComponent(lead.email)}&created_at=gte.${since}&limit=2`
  );
  if (recent.length > 1) return;
  const { contact } = await getContent();
  await send([lead.email], confirmationEmail(lead, contact), studio());
}

/** Call after the lead is saved. Never throws: the enquiry is safe even if an email is not sent. */
export async function emailNewLead(lead) {
  const results = await Promise.allSettled([send(studio(), newLeadEmail(lead, adminUrl()), lead.email), confirm(lead)]);
  results.forEach((r, i) => r.status === 'rejected' && console.error(i ? 'Confirmation not sent:' : 'New enquiry alert not sent:', r.reason));
}

/** Emails the studio one list of enquiries still marked New after a day. Returns how many there were. */
export async function sendReminder() {
  const before = new Date(Date.now() - DAY_MS).toISOString();
  const leads = await supabase(
    `/rest/v1/leads?select=name,preferred_service,created_at&status=eq.new&created_at=lt.${before}&order=created_at.asc&limit=200`
  );
  if (leads.length) await send(studio(), reminderEmail(leads, adminUrl()));
  return leads.length;
}
