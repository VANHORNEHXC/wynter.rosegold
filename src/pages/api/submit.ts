import type { APIRoute } from 'astro';
import {
  INTAKE_NOTIFY_FROM,
  INTAKE_NOTIFY_TO,
  RESEND_API_KEY,
} from 'astro:env/server';
import { getDb } from '../../lib/db';
import { dictionary, isLocale } from '../../lib/i18n';
import { newRef } from '../../lib/ref';
import { rateLimited } from '../../lib/rate-limit';
import { projectFiles, projects } from '../../lib/schema';
import {
  fieldErrors,
  submissionSchema,
  type Submission,
} from '../../lib/validation';

export const prerender = false;

function json(body: unknown, status = 200) {
  return new Response(JSON.stringify(body), {
    status,
    headers: {
      'content-type': 'application/json',
      'cache-control': 'no-store',
    },
  });
}

const ESCAPES: Record<string, string> = {
  '&': '&amp;',
  '<': '&lt;',
  '>': '&gt;',
  '"': '&quot;',
};

const esc = (value: string) => value.replace(/[&<>"]/g, (c) => ESCAPES[c] ?? c);

/** Best-effort notification: never fails the client's submission. */
async function notify(ref: string, data: Submission) {
  if (!RESEND_API_KEY || !INTAKE_NOTIFY_TO || !INTAKE_NOTIFY_FROM) return;

  try {
    const { Resend } = await import('resend');

    const rows: Array<[string, string | undefined]> = [
      ['Reference', ref],
      ['Name', data.name],
      ['Email', data.email],
      ['Phone', data.phone],
      ['Type', data.projectType],
      ['Location', data.location],
      ['Area', data.areaSqft ? `${data.areaSqft} sq ft` : undefined],
      ['Budget', data.budgetBand],
      ['Timeline', data.timeline],
    ];

    const table = rows
      .filter(([, value]) => Boolean(value))
      .map(
        ([key, value]) =>
          `<tr><td style="padding:4px 12px 4px 0;color:#5f5a52">${key}</td><td>${esc(
            String(value),
          )}</td></tr>`,
      )
      .join('');

    const files = data.files.length
      ? `<p style="margin-top:16px"><strong>Attachments</strong></p><ul>${data.files
          .map(
            (file) =>
              `<li><a href="${esc(file.url)}">${esc(file.filename)}</a> (${Math.round(
                file.bytes / 1024,
              )} KB)</li>`,
          )
          .join('')}</ul>`
      : '';

    const html = `<div style="font-family:system-ui,sans-serif;font-size:14px;line-height:1.6">
      <p><strong>New project brief: ${esc(ref)}</strong></p>
      <table>${table}</table>
      <p style="margin-top:16px;white-space:pre-wrap">${esc(data.message)}</p>
      ${files}
    </div>`;

    const { error } = await new Resend(RESEND_API_KEY).emails.send({
      from: INTAKE_NOTIFY_FROM,
      to: INTAKE_NOTIFY_TO,
      replyTo: data.email,
      subject: `New brief ${ref}: ${data.projectType}${data.location ? `, ${data.location}` : ''}`,
      html,
    });

    if (error) console.error('[intake] email not sent', error);
  } catch (error) {
    console.error('[intake] email notification failed', error);
  }
}

export const POST: APIRoute = async ({ request }) => {
  const wantsHtml = (request.headers.get('accept') ?? '').includes('text/html');
  const contentType = request.headers.get('content-type') ?? '';

  let raw: unknown;

  try {
    raw = contentType.includes('application/json')
      ? await request.json()
      : Object.fromEntries((await request.formData()).entries());
  } catch {
    return json({ error: 'That submission could not be read.' }, 400);
  }

  const rawRecord = raw && typeof raw === 'object' ? (raw as Record<string, unknown>) : {};
  const locale = isLocale(rawRecord.locale) ? rawRecord.locale : 'en';
  const copy = dictionary(locale);

  // Spam: a hidden field no person fills, and a form sent faster than anyone
  // could read it. Both answer like a normal failure, so a bot learns nothing.
  const honeypot = typeof rawRecord.website === 'string' ? rawRecord.website.trim() : '';
  const startedAt = Number(rawRecord.startedAt);
  const tooFast =
    Number.isFinite(startedAt) && startedAt > 0 && Date.now() - startedAt < 2500;
  if (honeypot || tooFast) {
    return json({ error: copy.api.check }, 422);
  }

  const forwarded = request.headers.get('x-forwarded-for') ?? '';
  const clientKey =
    forwarded.split(',')[0]?.trim() || request.headers.get('x-real-ip') || 'unknown';
  if (rateLimited(clientKey)) {
    return json({ error: copy.api.tooMany }, 429);
  }

  const parsed = submissionSchema.safeParse(raw);

  if (!parsed.success) {
    const messages: Record<string, string> = {};
    for (const [field, code] of Object.entries(fieldErrors(parsed.error))) {
      messages[field] =
        (copy.fieldErrors as Record<string, string>)[code] ?? copy.fieldErrors.generic;
    }
    return json({ error: copy.api.check, fields: messages }, 422);
  }

  const data = parsed.data;
  const db = getDb();

  if (!db) {
    return json(
      {
        error: copy.api.notConnected,
      },
      503,
    );
  }

  const ref = newRef();

  try {
    const [row] = await db
      .insert(projects)
      .values({
        ref,
        name: data.name,
        email: data.email,
        phone: data.phone ?? null,
        projectType: data.projectType,
        location: data.location ?? null,
        areaSqft: data.areaSqft ?? null,
        budgetBand: data.budgetBand ?? null,
        timeline: data.timeline ?? null,
        message: data.message,
        source: 'web',
      })
      .returning({ id: projects.id });

    if (!row) throw new Error('insert returned no row');

    if (data.files.length > 0) {
      await db.insert(projectFiles).values(
        data.files.map((file) => ({
          projectId: row.id,
          storageKey: file.pathname,
          url: file.url,
          filename: file.filename,
          mime: file.mime,
          bytes: file.bytes,
        })),
      );
    }

    await notify(ref, data);
  } catch (error) {
    console.error('[intake] could not store submission', error);
    return json(
      { error: copy.api.saveFailed },
      500,
    );
  }

  // No-JS fallback: the plain form post lands back on the page.
  if (wantsHtml) {
    return new Response(null, {
      status: 303,
      headers: { location: `/submit?ref=${encodeURIComponent(ref)}` },
    });
  }

  return json({ ok: true, ref });
};
