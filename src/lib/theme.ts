/**
 * The site palette. Each token is published to the page as the CSS custom
 * property named in global.css, so a colour saved in the admin replaces the
 * stylesheet default on the next request without a rebuild.
 */
export const palette = [
  {
    key: 'bone',
    setting: 'colorBone',
    label: 'Page background',
    role: 'The paper-like background behind the whole site.',
    default: '#f3efe6',
  },
  {
    key: 'paper',
    setting: 'colorPaper',
    label: 'Panels and fields',
    role: 'The lighter surface used for panels, cards and form fields.',
    default: '#faf8f2',
  },
  {
    key: 'sand',
    setting: 'colorSand',
    label: 'Soft accent',
    role: 'Warm fills, selected text and quiet highlights.',
    default: '#e4dbc9',
  },
  {
    key: 'ink',
    setting: 'colorInk',
    label: 'Main text',
    role: 'Headlines and body copy. Keep it dark enough to read.',
    default: '#17140f',
  },
  {
    key: 'ash',
    setting: 'colorAsh',
    label: 'Secondary text',
    role: 'Captions, labels and supporting copy.',
    default: '#514a42',
  },
  {
    key: 'rosegold',
    setting: 'colorRosegold',
    label: 'Signature accent',
    role: 'The warm accent in the glass gradients and small details.',
    default: '#a97a63',
  },
  {
    key: 'clay',
    setting: 'colorClay',
    label: 'Links and buttons',
    role: 'Link hover, focus and the main call to action.',
    default: '#684333',
  },
  {
    key: 'moss',
    setting: 'colorMoss',
    label: 'Deep green',
    role: 'A quiet second accent for status and detail.',
    default: '#3c4338',
  },
] as const;

export type PaletteToken = (typeof palette)[number];
export type PaletteSetting = PaletteToken['setting'];

export const paletteDefaults = Object.fromEntries(
  palette.map((token) => [token.setting, token.default]),
) as Record<PaletteSetting, string>;

const HEX = /^#?([0-9a-f]{3}|[0-9a-f]{6})$/i;

/** Accepts `#f3efe6`, `f3efe6` or `#fe6`; anything else is not a colour. */
export function normalizeHex(value: unknown): string | null {
  if (typeof value !== 'string') return null;
  const match = HEX.exec(value.trim());
  if (!match) return null;
  const digits = match[1];
  const full =
    digits.length === 3
      ? digits
          .split('')
          .map((digit) => digit + digit)
          .join('')
      : digits;
  return `#${full.toLowerCase()}`;
}

/** The inline custom properties for a saved palette, defaults included. */
export function paletteStyle(
  settings: Partial<Record<PaletteSetting, string>>,
): string {
  return palette
    .map(
      (token) =>
        `--color-${token.key}:${normalizeHex(settings[token.setting]) ?? token.default}`,
    )
    .join(';');
}
