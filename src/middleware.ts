import { defineMiddleware } from 'astro:middleware';
import { SESSION_COOKIE, readSession } from './lib/auth';

/**
 * Gate the studio admin. Every admin page also checks the session itself, so
 * this is the outer lock rather than the only one.
 */
export const onRequest = defineMiddleware(async (context, next) => {
  const { pathname } = context.url;
  const isAdminPage = pathname === '/admin' || pathname.startsWith('/admin/');
  const isAdminApi = pathname.startsWith('/api/admin/');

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
