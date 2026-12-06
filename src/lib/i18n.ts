import { defaultSettings, translatableSettings, type StudioSettings } from './settings';
import { en, type Dictionary } from './locales/en';
import { es } from './locales/es';
import { fr } from './locales/fr';
import { translateMany } from './translate';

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

/** Manual copy wins, then shipped copy for unchanged defaults, then DeepL. */
export async function localizeSettings(
  settings: StudioSettings,
  locale: Locale,
): Promise<StudioSettings> {
  if (locale === 'en') return settings;
  const localized = { ...settings };
  // Old seed values are placeholders, not publishable addresses or hours.
  if (settings.city === 'Studio address to be confirmed') localized.city = '';
  if (settings.hours === 'Monday to Friday, 9am to 6pm') localized.hours = '';
  const shipped = dictionary(locale).settings;
  const autoKeys: (keyof StudioSettings)[] = [];
  for (const key of translatableSettings) {
    const translated = settings.translations[locale]?.[key]?.trim();
    if (translated) localized[key] = translated;
    else if (settings[key] === defaultSettings[key]) localized[key] = shipped[key];
    else autoKeys.push(key);
  }
  autoKeys.push(
    'homeHeroAlt', 'homeHeroCaption', 'homeStudioAlt',
    'homeMaterialsAlt', 'homeMaterialsCaption', 'serviceArchitectureAlt',
    'serviceInteriorsAlt', 'serviceDeliveryAlt',
  );
  if (localized.city) autoKeys.push('city');
  if (localized.hours) autoKeys.push('hours');
  const translated = await translateMany(locale, autoKeys.map((key) => ({ text: settings[key] as string })));
  for (const [i, key] of autoKeys.entries()) {
    (localized as unknown as Record<string, unknown>)[key] = translated[i];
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

const whatsappCopy: Record<Locale, { project: string; found: string; reference: (ref: string) => string }> = {
  en: {
    project: 'Hello Wynter, I would like to discuss a project.',
    found: 'Hello Wynter, I found your site and would like to talk about a project.',
    reference: (ref) => `Hello Wynter, my brief reference is ${ref}.`,
  },
  es: {
    project: 'Hola Wynter, me gustaría conversar sobre un proyecto.',
    found: 'Hola Wynter, encontré tu sitio y me gustaría conversar sobre un proyecto.',
    reference: (ref) => `Hola Wynter, mi referencia de proyecto es ${ref}.`,
  },
  fr: {
    project: 'Bonjour Wynter, j’aimerais discuter d’un projet.',
    found: 'Bonjour Wynter, j’ai découvert votre site et j’aimerais discuter d’un projet.',
    reference: (ref) => `Bonjour Wynter, ma référence de projet est ${ref}.`,
  },
};

export function whatsappText(locale: Locale, kind: 'project' | 'found' | 'reference', ref = ''): string {
  const copy = whatsappCopy[locale];
  return kind === 'reference' ? copy.reference(ref) : copy[kind];
}
