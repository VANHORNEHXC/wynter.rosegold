import { createHash, createHmac, timingSafeEqual } from 'node:crypto';
import {
  ADMIN_EMAIL,
  ADMIN_PASSWORD,
  ADMIN_SESSION_SECRET,
} from 'astro:env/server';

export const SESSION_COOKIE = 'wr_admin';
const MAX_AGE_SECONDS = 60 * 60 * 12;

/** True once ADMIN_EMAIL and ADMIN_PASSWORD exist in the environment. */
export const adminConfigured = Boolean(ADMIN_EMAIL && ADMIN_PASSWORD);

function digest(value: string): Buffer {
  return createHash('sha256').update(value, 'utf8').digest();
}

/** Fixed-length digests first, so the comparison itself leaks nothing. */
function safeEqual(a: string, b: string): boolean {
  return timingSafeEqual(digest(a), digest(b)) && a.length === b.length;
}

export function credentialsValid(email: string, password: string): boolean {
  if (!ADMIN_EMAIL || !ADMIN_PASSWORD) return false;
  const emailOk = safeEqual(
    email.trim().toLowerCase(),
    ADMIN_EMAIL.trim().toLowerCase(),
  );
  const passwordOk = safeEqual(password, ADMIN_PASSWORD);
  return emailOk && passwordOk;
}

function secret(): string {
  return (
    ADMIN_SESSION_SECRET ||
    `wr-session:${ADMIN_EMAIL ?? ''}:${ADMIN_PASSWORD ?? ''}`
  );
}

function sign(payload: string): string {
  return createHmac('sha256', secret()).update(payload).digest('base64url');
}

/** Signed, stateless session: `base64url(payload).hmac`. No table required. */
export function createSession(email: string): string {
  const payload = Buffer.from(
    JSON.stringify({ sub: email, exp: Date.now() + MAX_AGE_SECONDS * 1000 }),
    'utf8',
  ).toString('base64url');
  return `${payload}.${sign(payload)}`;
}

export function readSession(value: string | undefined): string | null {
  if (!value) return null;

  const [payload, signature] = value.split('.');
  if (!payload || !signature) return null;
  if (!safeEqual(signature, sign(payload))) return null;

  try {
    const data = JSON.parse(
      Buffer.from(payload, 'base64url').toString('utf8'),
    ) as { sub?: unknown; exp?: unknown };

    if (typeof data.sub !== 'string' || !data.sub) return null;
    if (typeof data.exp !== 'number' || data.exp < Date.now()) return null;
    return data.sub;
  } catch {
    return null;
  }
}

export const sessionCookieOptions = {
  httpOnly: true,
  sameSite: 'lax' as const,
  path: '/',
  secure: import.meta.env.PROD,
  maxAge: MAX_AGE_SECONDS,
};
