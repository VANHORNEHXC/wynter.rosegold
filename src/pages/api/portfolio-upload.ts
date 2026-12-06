import type { APIRoute } from 'astro';
import { handleUpload, type HandleUploadBody } from '@vercel/blob/client';
import { SESSION_COOKIE, readSession } from '../../lib/auth';
import { BLOB_READ_WRITE_TOKEN } from 'astro:env/server';

export const prerender = false;

const imageTypes = ['image/jpeg', 'image/png', 'image/webp', 'image/avif'];
const videoTypes = ['video/mp4', 'video/webm'];

export const POST: APIRoute = async ({ request, cookies }) => {
  let body: HandleUploadBody;
  try {
    body = (await request.json()) as HandleUploadBody;
  } catch {
    return Response.json({ error: 'Invalid upload request.' }, { status: 400 });
  }

  if (body.type === 'blob.generate-client-token' && !readSession(cookies.get(SESSION_COOKIE)?.value)) {
    return Response.json({ error: 'Please sign in again.' }, { status: 401 });
  }

  try {
    const result = await handleUpload({
      body,
      request,
      token: BLOB_READ_WRITE_TOKEN,
      onBeforeGenerateToken: async (pathname) => {
        const kind = pathname.startsWith('portfolio/images/') ? 'image'
          : pathname.startsWith('portfolio/videos/') ? 'video' : null;
        if (!kind) throw new Error('Invalid media path.');
        return {
          allowedContentTypes: kind === 'image' ? imageTypes : videoTypes,
          maximumSizeInBytes: kind === 'image' ? 100 * 1024 * 1024 : 1024 * 1024 * 1024,
          addRandomSuffix: true,
          tokenPayload: JSON.stringify({ purpose: 'portfolio-media', kind }),
        };
      },
    });
    return Response.json(result);
  } catch (error) {
    console.error('[admin media] upload failed', error);
    return Response.json({ error: error instanceof Error ? error.message : 'Upload failed.' }, { status: 400 });
  }
};
