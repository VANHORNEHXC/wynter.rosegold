import { sql } from 'drizzle-orm';
import { getDb } from './db';
import { siteSettings } from './schema';
import { site } from './site';

export type StudioSettings = {
  name: string;
  tagline: string;
  description: string;
  email: string;
  phone: string;
  phoneHref: string;
  city: string;
  instagram: string;
  instagramHandle: string;
  hours: string;
};

/** Fields the admin may edit. `phoneHref` is derived when saving. */
export const editableSettings = [
  'name',
  'tagline',
  'description',
  'email',
  'phone',
  'city',
  'instagram',
  'instagramHandle',
  'hours',
] as const;

export type EditableSetting = (typeof editableSettings)[number];

export const defaultSettings: StudioSettings = { ...site };

export function phoneHrefFor(phone: string): string {
  const cleaned = phone.replace(/[^\d+]/g, '');
  if (!cleaned) return '';
  return cleaned.startsWith('+') ? cleaned : `+${cleaned}`;
}

/**
 * Saved settings on top of the defaults in src/lib/site.ts. Read at build time
 * by the public pages; falls back to the file if the database is unreachable.
 */
export async function getSettings(): Promise<StudioSettings> {
  const db = getDb();
  if (!db) return defaultSettings;

  try {
    const rows = await db.select().from(siteSettings);
    if (rows.length === 0) return defaultSettings;

    const merged: StudioSettings = { ...defaultSettings };
    for (const row of rows) {
      if (row.key in merged && row.value !== '') {
        merged[row.key as keyof StudioSettings] = row.value;
      }
    }
    return merged;
  } catch (error) {
    console.error('[settings] could not read, using file defaults', error);
    return defaultSettings;
  }
}

export async function saveSettings(
  input: Partial<Record<EditableSetting, string>>,
): Promise<void> {
  const db = getDb();
  if (!db) throw new Error('No database configured.');

  const rows = Object.entries(input)
    .filter(([, value]) => typeof value === 'string')
    .map(([key, value]) => ({ key, value: String(value).trim() }));

  if (rows.length === 0) return;

  await db
    .insert(siteSettings)
    .values(rows)
    .onConflictDoUpdate({
      target: siteSettings.key,
      set: { value: sql`excluded.value`, updatedAt: new Date() },
    });
}
