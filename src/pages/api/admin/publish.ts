import type { APIRoute } from 'astro';
import { VERCEL_DEPLOY_HOOK_URL } from 'astro:env/server';
import { SESSION_COOKIE, readSession } from '../../../lib/auth';

export const prerender = false;

export const POST: APIRoute = async ({ cookies, redirect }) => {
  if (!readSession(cookies.get(SESSION_COOKIE)?.value)) {
    return redirect('/admin');
  }

  if (!VERCEL_DEPLOY_HOOK_URL) {
    return redirect('/admin/settings?publish=unconfigured');
  }

  try {
    const response = await fetch(VERCEL_DEPLOY_HOOK_URL, { method: 'POST' });
    return redirect(
      `/admin/settings?publish=${response.ok ? 'ok' : 'failed'}`,
    );
  } catch (error) {
    console.error('[admin] deploy hook failed', error);
    return redirect('/admin/settings?publish=failed');
  }
};
