import { NextResponse } from 'next/server';
import { adminPassword, requireAdminNetwork, SESSION_COOKIE, sessionSecret } from '@/lib/adminAccess';
import { createSession, MIN_PASSWORD, passwordMatches, SESSION_SECONDS } from '@/lib/session';

const WINDOW_MS = 15 * 60 * 1000;
const MAX_FAILURES = 10;
// Shared by everyone on purpose: only approved IPs get this far.
// shortcut: per-instance memory, resets on cold starts; move to the database if approved networks stop being trusted
let failures = [];

function go(path, cookie) {
  const res = new NextResponse(null, { status: 303, headers: { Location: path, 'Cache-Control': 'no-store' } });
  if (cookie) {
    const secure = process.env.NODE_ENV === 'production';
    res.cookies.set(SESSION_COOKIE, cookie.value, { httpOnly: true, secure, sameSite: 'strict', path: '/', maxAge: cookie.maxAge });
  }
  return res;
}

/** Signs in with the password field, or out when the form has a signout field. */
export async function POST(request) {
  requireAdminNetwork();
  const origin = request.headers.get('origin');
  if (!origin || !URL.canParse(origin) || new URL(origin).host !== request.headers.get('host')) {
    return new NextResponse(null, { status: 403 });
  }
  const form = await request.formData().catch(() => new FormData());
  if (form.has('signout')) return go('/login', { value: '', maxAge: 0 });
  if (adminPassword().length < MIN_PASSWORD) return go('/login');

  const now = Date.now();
  failures = failures.filter((t) => now - t < WINDOW_MS);
  if (failures.length >= MAX_FAILURES) return go('/login?error=wait');
  if (!passwordMatches(form.get('password'), adminPassword())) {
    failures.push(now);
    return go('/login?error=wrong');
  }
  return go('/', { value: createSession(sessionSecret()), maxAge: SESSION_SECONDS });
}
