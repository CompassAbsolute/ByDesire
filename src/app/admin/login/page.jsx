import { redirect } from 'next/navigation';
import { adminPassword, adminSignedIn } from '@/lib/adminAccess';
import { MIN_PASSWORD } from '@/lib/session';

const ERRORS = {
  wrong: 'That password is not right.',
  wait: 'Too many wrong passwords. Wait 15 minutes, then try again.',
};

export default function LoginPage({ searchParams }) {
  if (adminSignedIn()) redirect('/');
  const error = Object.hasOwn(ERRORS, searchParams.error ?? '') && ERRORS[searchParams.error];

  return (
    <div className="max-w-sm">
      <h1 className="font-editorial text-[32px] mb-6">Sign in</h1>
      {adminPassword().length < MIN_PASSWORD ? (
        <p role="alert">
          No password is set up yet. Add ADMIN_PASSWORD, at least {MIN_PASSWORD} characters, as described in .env.example.
        </p>
      ) : (
        <form action="/session" method="post" className="space-y-4">
          <label className="block">
            <span className="block text-[12px] mb-1.5">Password</span>
            <input
              type="password"
              name="password"
              required
              autoFocus
              autoComplete="current-password"
              aria-describedby={error ? 'login-error' : undefined}
              className="ref-input h-11"
            />
          </label>
          {error && <p id="login-error" role="alert" className="text-red-300">{error}</p>}
          <button type="submit" className="btn-gold-rect min-h-[44px]">Sign in</button>
        </form>
      )}
    </div>
  );
}
