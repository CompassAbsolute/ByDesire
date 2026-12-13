import { createHash, createHmac, timingSafeEqual } from 'node:crypto';

export const SESSION_SECONDS = 12 * 60 * 60;
export const MIN_PASSWORD = 12;

const digest = (s) => createHash('sha256').update(s).digest();
const sign = (expires, secret) => createHmac('sha256', secret).update(String(expires)).digest('base64url');

/** An unset or short password never matches, so a missing setting keeps everyone out. */
export function passwordMatches(input, password) {
  return (password || '').length >= MIN_PASSWORD && typeof input === 'string' && timingSafeEqual(digest(input), digest(password));
}

export function createSession(secret, now = Date.now()) {
  const expires = now + SESSION_SECONDS * 1000;
  return `${expires}.${sign(expires, secret)}`;
}

export function sessionValid(token, secret, now = Date.now()) {
  const [expires, signature] = (token || '').split('.');
  if (!signature || !(Number(expires) > now)) return false;
  return timingSafeEqual(digest(signature), digest(sign(expires, secret)));
}
