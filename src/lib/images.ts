/** WebP variants exist for bundled project photography. Uploaded images use the original URL. */
const bundledWidths: Record<string, number> = {
  hero: 1600,
  materials: 1600,
  'ridge-house': 1600,
  studio: 1189,
  'terrace-study': 1600,
  'the-long-room': 1600,
};

export function imageWebpSet(src: string): string | undefined {
  const match = /^\/images\/([a-z0-9-]+)\.jpg$/.exec(src);
  if (!match) return undefined;
  const stem = match[1];
  const fullWidth = bundledWidths[stem];
  if (!fullWidth) return undefined;

  return [...new Set([480, 960, fullWidth])]
    .map((width) => `/images/${stem}-${width}.webp ${width}w`)
    .join(', ');
}
