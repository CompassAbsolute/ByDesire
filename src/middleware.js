import { NextResponse } from 'next/server';
import { isAdminHost } from '@/lib/adminHost';

// Routing only: the admin host serves /admin/*, and the public site hides it.
// Who may see the admin is decided by requireAdmin() in src/lib/adminAccess.js.
export function middleware(request) {
  const url = request.nextUrl.clone();
  const isAdminPath = url.pathname === '/admin' || url.pathname.startsWith('/admin/');

  if (isAdminHost(request.headers.get('host'))) {
    url.pathname = url.pathname === '/' ? '/admin' : `/admin${url.pathname}`;
    // Stops Next forwarding an action posted to the wrong page back to this server: that request hangs
    // for minutes, so anyone could use it to tie the site up. Every admin page has all the actions.
    const headers = new Headers(request.headers);
    headers.set('x-action-forwarded', '1');
    const res = NextResponse.rewrite(url, { request: { headers } });
    res.headers.set('X-Frame-Options', 'DENY');
    res.headers.set('X-Robots-Tag', 'noindex, nofollow');
    res.headers.set('Referrer-Policy', 'same-origin');
    return res;
  }
  // The public site has no server actions, so this can only be a probe (see the note above)
  if (request.headers.has('next-action')) return new NextResponse(null, { status: 404 });
  if (isAdminPath) {
    url.pathname = '/page-not-found'; // falls through to the catch-all 404
    return NextResponse.rewrite(url);
  }
  return NextResponse.next();
}

export const config = { matcher: ['/((?!_next/|assets/|icon.svg).*)'] };
