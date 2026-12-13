import test from 'node:test';
import assert from 'node:assert/strict';
import { confirmationEmail, newLeadEmail, reminderEmail } from './emails.js';

const lead = {
  name: 'Eve <img src=x>\nBcc: a@b.co', email: 'eve@example.com', phone: '', location: '',
  preferred_service: 'Visit evil.example', message: '<script>x</script>\nTimeline: now', created_at: '2026-01-01T00:00:00Z',
};
const thanks = { thanksTitle: 'Thank you.', thanksText: 'We will <b>call</b>.' };

test('visitor text is escaped and cannot break the subject line', () => {
  const now = Date.parse('2026-01-03T01:00:00Z');
  for (const mail of [newLeadEmail(lead, 'http://a'), reminderEmail([lead], 'http://a', now), confirmationEmail(lead, thanks)]) {
    assert.ok(!/<script>|<img src=x|<b>/.test(mail.html));
    assert.ok(!/[\r\n]/.test(mail.subject));
  }
  assert.match(reminderEmail([lead], 'http://a', now).text, /waiting 2 days/);
});

test('the confirmation never carries text a stranger typed', () => {
  for (const name of ['Visit http://evil.example', 'evil.example now', 'Win$$$ x']) {
    const { html, text, subject } = confirmationEmail({ ...lead, name }, thanks);
    assert.ok(!/evil|Win|Timeline|script&/.test(html + text + subject));
  }
  assert.match(confirmationEmail({ ...lead, name: "Zoë O'Neil" }, thanks).text, /^Hello Zoë,/);
});
