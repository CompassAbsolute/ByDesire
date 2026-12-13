// The emails themselves: pure functions that return { subject, html, text }. Sending is in mailer.js.
// Email apps need tables, inline styles and system fonts; Georgia stands in for the site's Playfair Display.

const SERIF = "Georgia,'Times New Roman',serif";
const SANS = "Inter,-apple-system,'Segoe UI',Helvetica,Arial,sans-serif";
const GOLD = '#D8B776';

const esc = (s) => String(s).replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`);
const lines = (s) => esc(s).replace(/\r?\n/g, '<br>');
const oneLine = (s) => String(s).replace(/\s+/g, ' ').trim();

const text = (html) => `<p style="margin:0 0 20px;font:15px/1.65 ${SANS};color:#B9B8B2">${html}</p>`;
// No href when ADMIN_HOST is not set
const button = (href, label) => !href ? '' :
  `<table role="presentation" cellpadding="0" cellspacing="0" style="margin:8px 0 4px"><tr><td bgcolor="${GOLD}" style="border-radius:2px"><a href="${esc(href)}" style="display:inline-block;padding:13px 24px;font:600 14px/1 ${SANS};color:#131312;text-decoration:none">${esc(label)}</a></td></tr></table>`;

function layout({ title, preview, body, footer }) {
  return `<!doctype html>
<html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="color-scheme" content="dark"><meta name="supported-color-schemes" content="dark"><title>${esc(title)}</title></head>
<body style="margin:0;padding:0;background:#131312">
<div style="display:none;max-height:0;overflow:hidden">${esc(preview)}</div>
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" bgcolor="#131312" style="background:#131312"><tr><td align="center" style="padding:36px 16px">
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="max-width:560px">
<tr><td align="center" style="padding:0 0 10px"><img src="cid:logo" width="200" alt="by desire" style="display:block;width:200px;height:auto;border:0;font:28px ${SERIF};color:${GOLD}"></td></tr>
<tr><td align="center" style="padding:0 0 28px;font:10px/1.4 ${SANS};letter-spacing:2px;color:${GOLD}">DESIGN &bull; MANAGE &bull; MAINTAIN</td></tr>
<tr><td bgcolor="#1A1A18" style="background:#1A1A18;border:1px solid #2E2D2A;border-top:2px solid ${GOLD};padding:34px 28px">
<h1 style="margin:0 0 18px;font:400 28px/1.25 ${SERIF};color:#F5F5F3">${esc(title)}</h1>
${body}
</td></tr>
<tr><td align="center" style="padding:24px 12px 0;font:12px/1.6 ${SANS};color:#8C8B85">${footer}</td></tr>
</table></td></tr></table></body></html>`;
}

const NAME = 'Desire Collective Barbados';

/** To the studio, as soon as an enquiry is saved. */
export function newLeadEmail(lead, adminUrl) {
  const rows = [
    ['Service', lead.preferred_service],
    ['Email', lead.email],
    ['Phone', lead.phone],
    ['Property location', lead.location],
    ['Message', lead.message],
  ].filter(([, v]) => v);
  const row = ([label, value]) =>
    `<tr><td style="padding:12px 0;border-top:1px solid #2E2D2A;font:15px/1.6 ${SANS};color:#F5F5F3;word-break:break-word"><span style="display:block;font-size:12px;color:#8C8B85">${label}</span>${lines(value)}</td></tr>`;
  return {
    subject: `New enquiry: ${oneLine(lead.name)}, ${oneLine(lead.preferred_service)}`,
    html: layout({
      title: `New enquiry from ${oneLine(lead.name)}`,
      preview: oneLine(lead.message).slice(0, 120),
      body: `<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="margin:0 0 22px">${rows.map(row).join('')}</table>${button(adminUrl, 'Open enquiries')}`,
      footer: `Reply to this email to write to ${esc(oneLine(lead.name))} directly.`,
    }),
    text: `New enquiry from ${oneLine(lead.name)}\n\n${rows.map(([l, v]) => `${l}: ${v}`).join('\n')}\n\nOpen enquiries: ${adminUrl}\nReply to this email to write to them directly.`,
  };
}

/**
 * To the visitor. Anyone can type someone else's address into the form, so this repeats nothing they
 * wrote except a plain first name: otherwise strangers could send their own text or links from our domain.
 */
export function confirmationEmail(lead, { thanksTitle, thanksText }) {
  const first = lead.name.trim().split(/\s+/)[0];
  const hello = /^[\p{L}\p{M}'’-]{2,30}$/u.test(first) ? `Hello ${first},` : 'Hello,';
  const more = 'If you would like to add anything, such as photos or measurements, just reply to this email.';
  return {
    subject: `We have your enquiry | ${NAME}`,
    html: layout({
      title: thanksTitle,
      preview: thanksText,
      body: text(esc(hello)) + text(lines(thanksText)) + text(more),
      footer: `${NAME}<br>You are receiving this because this address was entered in our enquiry form. If that was not you, you can ignore it.`,
    }),
    text: `${hello}\n\n${thanksText}\n\n${more}\n\n${NAME}\nYou are receiving this because this address was entered in our enquiry form. If that was not you, you can ignore it.`,
  };
}

const DAY_MS = 24 * 60 * 60 * 1000;
export const daysWaiting = (lead, now = Date.now()) => Math.floor((now - new Date(lead.created_at)) / DAY_MS);
export const waitingLabel = (days) => `waiting ${days} ${days === 1 ? 'day' : 'days'}`;

/** To the studio, daily, while enquiries are still marked New after a day. */
export function reminderEmail(leads, adminUrl, now = Date.now()) {
  const title = leads.length === 1 ? '1 enquiry is waiting for a reply' : `${leads.length} enquiries are waiting for a reply`;
  const rows = leads.map((l) => ({ name: oneLine(l.name), service: oneLine(l.preferred_service), wait: waitingLabel(daysWaiting(l, now)) }));
  const note = 'Change an enquiry from New to Contacted in the admin to stop its reminder.';
  return {
    subject: title,
    html: layout({
      title,
      preview: rows.map((r) => r.name).join(', '),
      body: `<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="margin:0 0 22px">${rows
        .map((r) => `<tr><td style="padding:14px 12px 14px 0;border-top:1px solid #2E2D2A;font:15px/1.5 ${SANS};color:#F5F5F3;word-break:break-word">${esc(r.name)}<span style="display:block;font-size:13px;color:#A0A09C">${esc(r.service)}</span></td><td align="right" valign="top" style="padding:14px 0;border-top:1px solid #2E2D2A;font:13px/1.7 ${SANS};color:${GOLD};white-space:nowrap">${r.wait}</td></tr>`)
        .join('')}</table>${button(adminUrl, 'Open enquiries')}`,
      footer: note,
    }),
    text: `${title}\n\n${rows.map((r) => `${r.name} (${r.service}), ${r.wait}`).join('\n')}\n\nOpen enquiries: ${adminUrl}\n${note}`,
  };
}
