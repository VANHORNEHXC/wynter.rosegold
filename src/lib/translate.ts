import { createHash } from 'node:crypto';
import { DEEPL_AUTH_KEY } from 'astro:env/server';
import { inArray, sql } from 'drizzle-orm';
import { getDb } from './db';
import { siteSettings } from './schema';
import type { TranslationLocale } from './settings';

export type TranslationInput = { text: string; format?: 'text' | 'html' };

const memory = new Map<string, string>();
const encoder = new TextEncoder();

function cacheKey(locale: TranslationLocale, input: TranslationInput): string {
  const hash = createHash('sha256').update(`${input.format ?? 'text'}\0${input.text}`).digest('hex');
  return `auto_translation:v1:${locale}:${hash}`;
}

async function translateChunk(
  locale: TranslationLocale,
  inputs: TranslationInput[],
  format: 'text' | 'html',
): Promise<string[]> {
  const key = DEEPL_AUTH_KEY?.trim();
  if (!key) return inputs.map((input) => input.text);
  const host = key.endsWith(':fx') ? 'api-free.deepl.com' : 'api.deepl.com';
  const response = await fetch(`https://${host}/v2/translate`, {
    method: 'POST',
    headers: {
      Authorization: `DeepL-Auth-Key ${key}`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      text: inputs.map((input) => input.text),
      source_lang: 'EN',
      target_lang: locale.toUpperCase(),
      ...(format === 'html' ? { tag_handling: 'html' } : { preserve_formatting: true }),
    }),
    signal: AbortSignal.timeout(12000),
  });
  if (!response.ok) throw new Error(`DeepL returned HTTP ${response.status}`);
  const payload: unknown = await response.json();
  const rows = (payload as { translations?: { text?: unknown }[] })?.translations;
  if (!Array.isArray(rows) || rows.length !== inputs.length || rows.some((row) => typeof row?.text !== 'string')) {
    throw new Error('DeepL returned an incomplete translation');
  }
  return rows.map((row) => row.text as string);
}

/** Translate new content once, then reuse it across requests and deployments. */
export async function translateMany(
  locale: TranslationLocale,
  inputs: TranslationInput[],
): Promise<string[]> {
  if (inputs.length === 0) return [];
  const keys = inputs.map((input) => cacheKey(locale, input));
  const values = new Map<string, string>();
  for (const key of keys) {
    const hit = memory.get(key);
    if (hit !== undefined) values.set(key, hit);
  }
  const missingKeys = [...new Set(keys.filter((key, i) => inputs[i].text.trim() && !values.has(key)))];
  const db = getDb();
  if (db && missingKeys.length) {
    try {
      const rows = await db.select({ key: siteSettings.key, value: siteSettings.value })
        .from(siteSettings).where(inArray(siteSettings.key, missingKeys));
      for (const row of rows) {
        values.set(row.key, row.value);
        memory.set(row.key, row.value);
      }
    } catch (error) {
      console.error('[translation] cache read failed', error);
    }
  }

  if (DEEPL_AUTH_KEY?.trim()) {
    for (const format of ['text', 'html'] as const) {
      const pending = [...new Map(inputs.flatMap((input, i) => {
        const key = keys[i];
        return (input.format ?? 'text') === format && input.text.trim() && !values.has(key)
          ? [[key, input] as const] : [];
      })).entries()];
      // DeepL limits a request to 128 KiB. Leave room for JSON and headers.
      let chunk: typeof pending = [];
      let bytes = 0;
      const flush = async () => {
        if (!chunk.length) return;
        const current = chunk;
        chunk = [];
        bytes = 0;
        try {
          const translated = await translateChunk(locale, current.map(([, input]) => input), format);
          const rows = current.map(([key], i) => ({ key, value: translated[i] }));
          for (const row of rows) {
            values.set(row.key, row.value);
            memory.set(row.key, row.value);
          }
          if (db) {
            try {
              await db.insert(siteSettings).values(rows).onConflictDoUpdate({
                target: siteSettings.key,
                set: { value: sql`excluded.value`, updatedAt: new Date() },
              });
            } catch (error) {
              console.error('[translation] cache write failed', error);
            }
          }
        } catch (error) {
          console.error('[translation] provider failed', error);
        }
      };
      for (const entry of pending) {
        const size = encoder.encode(entry[1].text).byteLength;
        if (chunk.length && (chunk.length >= 40 || bytes + size > 100_000)) await flush();
        chunk.push(entry);
        bytes += size;
      }
      await flush();
    }
  }
  return inputs.map((input, i) => values.get(keys[i]) ?? input.text);
}
