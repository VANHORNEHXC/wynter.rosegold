import { defineMiddleware } from 'astro:middleware';
import { SESSION_COOKIE, readSession } from './lib/auth';
import {
  LOCALE_COOKIE,
  LOCALE_MAX_AGE,
  defaultLocale,
  isLocale,
} from './lib/i18n';

/**
 * Gate the studio admin. Every admin page also checks the session itself, so
 * this is the outer lock rather than the only one.
 *
 * Also resolves the visitor's language: `?lang=es` stores the choice in a
 * cookie and redirects to the same page without the parameter, so links stay
 * clean and every later request renders in that language.
 */
export const onRequest = defineMiddleware(async (context, next) => {
  const { pathname } = context.url;

  // Vercel terminates TLS, but a request that still arrives as http (an old
  // link, a custom domain being set up) is sent to the https address first.
  const isLocal = /^(localhost|127\.0\.0\.1|\[::1\])$/.test(context.url.hostname);
  if (context.url.protocol === 'http:' && !isLocal) {
    const secure = new URL(context.url);
    secure.protocol = 'https:';
    return context.redirect(secure.href, 301);
  }

  const isAdminPage = pathname === '/admin' || pathname.startsWith('/admin/');
  const isAdminApi = pathname.startsWith('/api/admin/');

  const requested = context.url.searchParams.get('lang');
  if (
    !isAdminPage &&
    !isAdminApi &&
    context.request.method === 'GET' &&
    requested &&
    isLocale(requested)
  ) {
    const clean = new URL(context.url);
    clean.searchParams.delete('lang');
    context.cookies.set(LOCALE_COOKIE, requested, {
      path: '/',
      maxAge: LOCALE_MAX_AGE,
      sameSite: 'lax',
    });
    return context.redirect(`${clean.pathname}${clean.search}`, 302);
  }

  const stored = context.cookies.get(LOCALE_COOKIE)?.value;
  context.locals.locale = isLocale(stored) ? stored : defaultLocale;

  if (!isAdminPage && !isAdminApi) {
    const response = await next();
    const pagePath = pathname.replace(/\/+$/, '') || '/';
    if (
      pagePath === '/' || pagePath === '/projects' || pagePath.startsWith('/projects/') ||
      pagePath === '/contact' || pagePath === '/submit' ||
      pagePath === '/privacy' || pagePath === '/terms'
    ) {
      response.headers.set('cache-control', 'no-store');
    }
    // Static assets are covered by vercel.json; these cover rendered pages.
    response.headers.set('x-content-type-options', 'nosniff');
    response.headers.set('x-frame-options', 'DENY');
    response.headers.set('referrer-policy', 'strict-origin-when-cross-origin');
    response.headers.set('permissions-policy', 'camera=(), microphone=(), geolocation=()');
    if (context.url.protocol === 'https:') {
      response.headers.set('strict-transport-security', 'max-age=31536000; includeSubDomains');
    }
    return response;
  }

  const email = readSession(context.cookies.get(SESSION_COOKIE)?.value);

  if (isAdminApi && !email) {
    return new Response(JSON.stringify({ error: 'Not signed in.' }), {
      status: 401,
      headers: {
        'content-type': 'application/json',
        'cache-control': 'no-store',
      },
    });
  }

  if (!email) {
    if (pathname === '/admin') return next();
    const nextPath = encodeURIComponent(pathname + context.url.search);
    return context.redirect(`/admin?next=${nextPath}`);
  }

  if (pathname === '/admin') return context.redirect('/admin/dashboard');

  const response = await next();
  response.headers.set('x-robots-tag', 'noindex, nofollow');
  response.headers.set('cache-control', 'no-store');
  return response;
});
