import 'server-only';
import { headers } from 'next/headers';
import { notFound } from 'next/navigation';
import { isAdminHost } from './adminHost';
import { ipAllowed } from './ip';

function clientIp(h) {
  // Vercel sets x-real-ip itself, so visitors can't fake it
  if (process.env.VERCEL) return h.get('x-real-ip');
  if (process.env.NODE_ENV === 'development') return h.get('x-forwarded-for');
  // shortcut: any other host gets no admin, because these headers could be forged there;
  // add that host's trusted client-IP header here if the site moves off Vercel
  return null;
}

/**
 * Call first in every admin page AND every server action. Actions can be posted to from any page
 * on the public site, so the middleware and the page check do not protect them.
 */
export function requireAdmin() {
  const h = headers();
  const allowlist =
    process.env.NODE_ENV === 'development' ? '127.0.0.1,::1' : process.env.ADMIN_ALLOWED_IPS;
  if (!isAdminHost(h.get('host')) || !ipAllowed(clientIp(h), allowlist)) notFound();
}
