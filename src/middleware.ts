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
      pagePath === '/contact' || pagePath === '/submit'
    ) {
      response.headers.set('cache-control', 'no-store');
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
