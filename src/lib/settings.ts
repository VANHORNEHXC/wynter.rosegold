import { notLike, sql } from 'drizzle-orm';
import { getDb } from './db';
import { siteSettings } from './schema';
import { site } from './site';
import { isSampleImage } from './media';
import { normalizeHex, palette } from './theme';

const paletteKeys = new Set<string>(palette.map((token) => token.setting));

export const translationLocales = ['es', 'fr'] as const;
export type TranslationLocale = (typeof translationLocales)[number];
export const translatableSettings = [
  'tagline',
  'description',
  'homeHeadline',
  'homeIntro',
  'homeStudioHeadline',
  'homeStudioBody',
  'serviceArchitectureTitle',
  'serviceArchitectureBody',
  'serviceInteriorsTitle',
  'serviceInteriorsBody',
  'serviceDeliveryTitle',
  'serviceDeliveryBody',
] as const;
export type TranslatableSetting = (typeof translatableSettings)[number];
export type SettingTranslations = Record<TranslationLocale, Partial<Record<TranslatableSetting, string>>>;

export function translationStorageKey(locale: TranslationLocale, key: TranslatableSetting): string {
  return `translation:${locale}:${key}`;
}

export type StudioSettings = {
  translations: SettingTranslations;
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
  colorBone: string;
  colorPaper: string;
  colorSand: string;
  colorInk: string;
  colorAsh: string;
  colorRosegold: string;
  colorClay: string;
  colorMoss: string;
  homeHeadline: string;
  homeIntro: string;
  homeStudioHeadline: string;
  homeStudioBody: string;
  homeHeroImage: string;
  homeHeroAlt: string;
  homeHeroVideo: string;
  homeHeroCaption: string;
  homeStudioImage: string;
  homeStudioAlt: string;
  homeMaterialsImage: string;
  homeMaterialsAlt: string;
  homeMaterialsCaption: string;
  serviceArchitectureImage: string;
  serviceArchitectureAlt: string;
  serviceArchitectureTitle: string;
  serviceArchitectureBody: string;
  serviceInteriorsImage: string;
  serviceInteriorsAlt: string;
  serviceInteriorsTitle: string;
  serviceInteriorsBody: string;
  serviceDeliveryImage: string;
  serviceDeliveryAlt: string;
  serviceDeliveryTitle: string;
  serviceDeliveryBody: string;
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
  'colorBone',
  'colorPaper',
  'colorSand',
  'colorInk',
  'colorAsh',
  'colorRosegold',
  'colorClay',
  'colorMoss',
  'homeHeadline',
  'homeIntro',
  'homeStudioHeadline',
  'homeStudioBody',
  'homeHeroImage',
  'homeHeroAlt',
  'homeHeroVideo',
  'homeHeroCaption',
  'homeStudioImage',
  'homeStudioAlt',
  'homeMaterialsImage',
  'homeMaterialsAlt',
  'homeMaterialsCaption',
  'serviceArchitectureImage',
  'serviceArchitectureAlt',
  'serviceArchitectureTitle',
  'serviceArchitectureBody',
  'serviceInteriorsImage',
  'serviceInteriorsAlt',
  'serviceInteriorsTitle',
  'serviceInteriorsBody',
  'serviceDeliveryImage',
  'serviceDeliveryAlt',
  'serviceDeliveryTitle',
  'serviceDeliveryBody',
] as const;

export type EditableSetting = (typeof editableSettings)[number];

export const defaultSettings: StudioSettings = {
  ...site,
  translations: { es: {}, fr: {} },
};

export function phoneHrefFor(phone: string): string {
  const cleaned = phone.replace(/[^\d+]/g, '');
  if (!cleaned) return '';
  return cleaned.startsWith('+') ? cleaned : `+${cleaned}`;
}

/**
 * Saved settings on top of the defaults in src/lib/site.ts. Public pages read
 * them on each request; fall back to the file if the database is unreachable.
 */
export async function getSettings(): Promise<StudioSettings> {
  const db = getDb();
  if (!db) return defaultSettings;

  try {
    const rows = await db.select().from(siteSettings)
      .where(notLike(siteSettings.key, 'auto_translation:%'));
    if (rows.length === 0) return defaultSettings;

    const merged: StudioSettings = {
      ...defaultSettings,
      translations: { es: {}, fr: {} },
    };
    for (const row of rows) {
      const [prefix, locale, key] = row.key.split(':');
      if (
        prefix === 'translation' &&
        (locale === 'es' || locale === 'fr') &&
        translatableSettings.includes(key as TranslatableSetting)
      ) {
        merged.translations[locale][key as TranslatableSetting] = row.value;
      } else if (Object.hasOwn(site, row.key)) {
        merged[row.key as Exclude<keyof StudioSettings, 'translations'>] =
          isSampleImage(row.value) ? '' : row.value;
      }
    }
    const retired = new Set(rows.filter((row) => isSampleImage(row.value)).map((row) => row.key));
    if (retired.has('homeHeroImage')) {
      merged.homeHeroAlt = '';
      merged.homeHeroCaption = '';
    }
    if (retired.has('homeStudioImage')) merged.homeStudioAlt = '';
    if (retired.has('homeMaterialsImage')) {
      merged.homeMaterialsAlt = '';
      merged.homeMaterialsCaption = '';
    }
    if (retired.has('serviceArchitectureImage')) merged.serviceArchitectureAlt = '';
    if (retired.has('serviceInteriorsImage')) merged.serviceInteriorsAlt = '';
    if (retired.has('serviceDeliveryImage')) merged.serviceDeliveryAlt = '';
    return merged;
  } catch (error) {
    console.error('[settings] could not read, using file defaults', error);
    return defaultSettings;
  }
}

export async function saveSettings(
  input: Partial<Record<EditableSetting, string>>,
  translations: Partial<SettingTranslations> = {},
): Promise<void> {
  const db = getDb();
  if (!db) throw new Error('No database configured.');

  const rows = Object.entries(input)
    .filter(([, value]) => typeof value === 'string')
    .map(([key, value]) => {
      const trimmed = String(value).trim();
      // A colour that does not parse is stored as empty, so the stylesheet
      // default applies rather than a broken custom property.
      const next = paletteKeys.has(key) ? normalizeHex(trimmed) ?? '' : trimmed;
      return { key, value: next };
    });

  for (const locale of translationLocales) {
    for (const key of translatableSettings) {
      const value = translations[locale]?.[key];
      if (typeof value === 'string') {
        rows.push({ key: translationStorageKey(locale, key), value: value.trim() });
      }
    }
  }

  if (rows.length === 0) return;

  await db
    .insert(siteSettings)
    .values(rows)
    .onConflictDoUpdate({
      target: siteSettings.key,
      set: { value: sql`excluded.value`, updatedAt: new Date() },
    });
}
