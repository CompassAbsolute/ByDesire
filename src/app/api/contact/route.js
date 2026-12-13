import { NextResponse } from 'next/server';
import { emailNewLead } from '@/lib/mailer';
import { supabase } from '@/lib/supabase';

// In-memory rate limiting store: Map of IP -> array of timestamps (ms)
// shortcut: per-instance memory, resets on serverless cold starts; move to Redis/KV if spam gets through.
const rateLimitMap = new Map();

// Configuration: Max 3 requests per 60 seconds per IP
const WINDOW_MS = 60 * 1000;
const MAX_REQUESTS = 3;

// Periodic cleanup of stale rate-limit entries (every 5 minutes)
setInterval(() => {
  const now = Date.now();
  for (const [ip, timestamps] of rateLimitMap.entries()) {
    const active = timestamps.filter((t) => now - t < WINDOW_MS);
    if (active.length === 0) {
      rateLimitMap.delete(ip);
    } else {
      rateLimitMap.set(ip, active);
    }
  }
}, 5 * 60 * 1000);

// Same characters the browser's email field accepts, so the address is safe to send to
const EMAIL = /^[\w.!#$%&'*+/=?^`{|}~-]+@[a-z0-9-]+(\.[a-z0-9-]+)+$/i;

const bad = (error) => NextResponse.json({ error }, { status: 400 });
const optionalString = (v, max) => v === undefined || v === '' || (typeof v === 'string' && v.length <= max);

export async function POST(request) {
  // 1. Identify Client IP from the host, never from the client-controlled x-forwarded-for header
  const clientIp = request.ip || request.headers.get('x-real-ip') || 'unknown';

  const now = Date.now();
  const recentRequests = (rateLimitMap.get(clientIp) || []).filter((time) => now - time < WINDOW_MS);

  // 2. Enforce Rate Limit (HTTP 429)
  if (recentRequests.length >= MAX_REQUESTS) {
    const retryAfterSeconds = Math.ceil((WINDOW_MS - (now - recentRequests[0])) / 1000);
    return NextResponse.json(
      {
        error: `Too many consultation requests from this connection. Please wait ${retryAfterSeconds} seconds before trying again.`,
        retryAfter: retryAfterSeconds,
      },
      { status: 429, headers: { 'Retry-After': String(retryAfterSeconds) } }
    );
  }

  // 3. Parse and Validate Form Payload
  let body;
  try {
    body = await request.json();
  } catch {
    return bad('Invalid request body.');
  }
  if (!body || typeof body !== 'object') return bad('Invalid request body.');

  const { name, email, phone, preferredService, location, message, company } = body;

  if (typeof name !== 'string' || name.trim().length < 2 || name.length > 120) {
    return bad('Please provide a valid name (2–120 characters).');
  }
  if (typeof email !== 'string' || email.length > 120 || !EMAIL.test(email.trim())) {
    return bad('Please provide a valid email address.');
  }
  if (typeof preferredService !== 'string' || preferredService.trim() === '' || preferredService.length > 80) {
    return bad('Please select a preferred service.');
  }
  if (typeof message !== 'string' || message.trim().length < 5 || message.length > 3000) {
    return bad('Please provide a message outlining your space requirements (5–3000 characters).');
  }
  if (!optionalString(phone, 40) || !optionalString(location, 150)) {
    return bad('Phone or location is invalid or too long.');
  }

  // 4. Record rate limit timestamp
  recentRequests.push(now);
  rateLimitMap.set(clientIp, recentRequests);

  const ok = NextResponse.json({
    success: true,
    message: 'Consultation request received. A principal will respond confidentially.',
  });

  // Honeypot: real visitors never see or fill "company"; pretend success so bots learn nothing.
  if (company) return ok;

  // 5. Save the lead. If that fails, say so instead of pretending it arrived.
  const lead = {
    name: name.trim(),
    email: email.trim().toLowerCase(),
    phone: phone?.trim() || '',
    preferred_service: preferredService.trim(),
    location: location?.trim() || '',
    message: message.trim(),
  };
  try {
    await supabase('/rest/v1/leads', { method: 'POST', headers: { Prefer: 'return=minimal' }, body: JSON.stringify(lead) });
  } catch (err) {
    console.error('Consultation request not saved:', err);
    return NextResponse.json(
      { error: 'We could not send your request just now. Please try again in a moment.' },
      { status: 502 }
    );
  }

  await emailNewLead(lead);
  return ok;
}
