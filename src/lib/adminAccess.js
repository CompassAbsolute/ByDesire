import 'server-only';
import { cookies, headers } from 'next/headers';
import { notFound, redirect } from 'next/navigation';
import { isAdminHost } from './adminHost';
import { ipAllowed } from './ip';
import { MIN_PASSWORD, sessionValid } from './session';

export const SESSION_COOKIE = process.env.NODE_ENV === 'production' ? '__Host-dc_admin' : 'dc_admin';
export const adminPassword = () => process.env.ADMIN_PASSWORD || '';
// Changing the password signs everyone out
export const sessionSecret = () => `${adminPassword()}\n${process.env.SUPABASE_SECRET_KEY || ''}`;

function clientIp(h) {
  // Vercel sets x-real-ip itself, so visitors can't fake it
  if (process.env.VERCEL) return h.get('x-real-ip');
  if (process.env.NODE_ENV === 'development') return h.get('x-forwarded-for');
  // shortcut: any other host gets no admin, because these headers could be forged there;
  // add that host's trusted client-IP header here if the site moves off Vercel
  return null;
}

/** Right address and approved IP, or a 404. On its own this is only enough for signing in. */
export function requireAdminNetwork() {
  const h = headers();
  const allowlist =
    process.env.NODE_ENV === 'development' ? '127.0.0.1,::1' : process.env.ADMIN_ALLOWED_IPS;
  if (!isAdminHost(h.get('host')) || !ipAllowed(clientIp(h), allowlist)) notFound();
}

/**
 * Check first in every server action. Actions can be posted to directly, so the page check does not
 * protect them. They report a lost session instead of redirecting, which would drop unsaved edits.
 */
export function adminSignedIn() {
  requireAdminNetwork();
  return adminPassword().length >= MIN_PASSWORD && sessionValid(cookies().get(SESSION_COOKIE)?.value, sessionSecret());
}

/** Call first in every admin page. */
export function requireAdmin() {
  if (!adminSignedIn()) redirect('/login');
}
