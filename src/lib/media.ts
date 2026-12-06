export type ProjectMedia = {
  type: 'image' | 'video';
  src: string;
  alt: string;
  caption: string;
  poster: string;
  autoplay: boolean;
};

export function validMediaUrl(value: string): boolean {
  return (value.startsWith('/') && !value.startsWith('//')) || /^https:\/\//i.test(value);
}

const sampleImages = new Set([
  '/images/hero.jpg',
  '/images/materials.jpg',
  '/images/ridge-house.jpg',
  '/images/studio.jpg',
  '/images/terrace-study.jpg',
  '/images/the-long-room.jpg',
]);

export function isSampleImage(value: string | null | undefined): boolean {
  return sampleImages.has(value ?? '');
}

/** Older gallery entries only have src and alt. */
export function normalizeGallery(value: unknown): ProjectMedia[] {
  if (!Array.isArray(value)) return [];
  return value.flatMap((item) => {
    if (!item || typeof item !== 'object') return [];
    const row = item as Record<string, unknown>;
    const src = String(row.src ?? '').trim();
    if (!validMediaUrl(src) || isSampleImage(src)) return [];
    const poster = String(row.poster ?? '').trim();
    return [{
      type: row.type === 'video' ? 'video' as const : 'image' as const,
      src,
      alt: String(row.alt ?? '').trim().slice(0, 300),
      caption: String(row.caption ?? '').trim().slice(0, 300),
      poster: validMediaUrl(poster) ? poster : '',
      autoplay: row.autoplay === true,
    }];
  });
}

export function parseGallery(value: string): ProjectMedia[] {
  const parsed: unknown = JSON.parse(value);
  if (!Array.isArray(parsed)) throw new Error('Gallery must be a list.');
  if (parsed.length > 30) throw new Error('Gallery is limited to 30 items.');
  if (parsed.some((item) => !item || typeof item !== 'object' || !validMediaUrl(String((item as Record<string, unknown>).src ?? '').trim()))) {
    throw new Error('Every gallery item needs a valid URL.');
  }
  return normalizeGallery(parsed);
}
