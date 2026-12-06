import { defaultSettings, translatableSettings, type StudioSettings } from './settings';
import { en, type Dictionary } from './locales/en';
import { es } from './locales/es';
import { fr } from './locales/fr';

export const locales = ['en', 'es', 'fr'] as const;
export type Locale = (typeof locales)[number];
export const defaultLocale: Locale = 'en';

/** Name of the cookie that remembers the visitor's choice. */
export const LOCALE_COOKIE = 'wr_lang';
export const LOCALE_MAX_AGE = 60 * 60 * 24 * 365;

export const localeNames: Record<Locale, string> = {
  en: 'English',
  es: 'Español',
  fr: 'Français',
};

export function isLocale(value: unknown): value is Locale {
  return typeof value === 'string' && (locales as readonly string[]).includes(value);
}

export const dictionaries: Record<Locale, Dictionary> = { en, es, fr };

export function dictionary(locale: Locale): Dictionary {
  return dictionaries[locale] ?? dictionaries[defaultLocale];
}

/**
 * A saved translation wins. If the English copy was edited but no translation
 * was supplied, show that current edit instead of obsolete shipped copy.
 * Unedited copy keeps its shipped Spanish or French translation.
 */
export function localizeSettings(
  settings: StudioSettings,
  locale: Locale,
): StudioSettings {
  if (locale === 'en') return settings;
  const localized = { ...settings };
  const shipped = dictionary(locale).settings;
  for (const key of translatableSettings) {
    const translated = settings.translations[locale]?.[key]?.trim();
    localized[key] = translated ||
      (settings[key] === defaultSettings[key] ? shipped[key] : settings[key]);
  }
  return localized;
}

type OptionGroup = 'projectTypes' | 'budgets' | 'timelines';

/** Stored values stay canonical English; only the visible label changes. */
export function optionLabel(
  locale: Locale,
  group: OptionGroup,
  value: string,
): string {
  const labels = dictionary(locale).options[group] as Record<string, string>;
  return labels[value] ?? value;
}
