import type { APIRoute } from 'astro';
import { handleUpload, type HandleUploadBody } from '@vercel/blob/client';
import { BLOB_READ_WRITE_TOKEN } from 'astro:env/server';

// Runs as a Vercel Function, not at build time.
export const prerender = false;

const MAX_BYTES = 50 * 1024 * 1024;

const ALLOWED = [
  'image/jpeg',
  'image/png',
  'image/webp',
  'image/heic',
  'application/pdf',
];

export const POST: APIRoute = async ({ request }) => {
  let body: HandleUploadBody;

  try {
    body = (await request.json()) as HandleUploadBody;
  } catch {
    return Response.json({ error: 'Expected an upload token request.' }, { status: 400 });
  }

  try {
    const jsonResponse = await handleUpload({
      body,
      request,
      token: BLOB_READ_WRITE_TOKEN,
      onBeforeGenerateToken: async () => ({
        allowedContentTypes: ALLOWED,
        maximumSizeInBytes: MAX_BYTES,
        // Unguessable filename: the brief uploads are readable-by-link.
        addRandomSuffix: true,
        tokenPayload: JSON.stringify({ purpose: 'project-brief' }),
      }),
    });

    return Response.json(jsonResponse);
  } catch (error) {
    console.error('[upload] token exchange failed', error);
    return Response.json(
      {
        error:
          error instanceof Error
            ? error.message
            : 'Uploads are not configured. Set BLOB_READ_WRITE_TOKEN.',
      },
      { status: 400 },
    );
  }
};
