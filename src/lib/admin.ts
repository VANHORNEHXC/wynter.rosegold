export const statuses = ['new', 'reviewing', 'quoted', 'won', 'lost'] as const;

export type EnquiryStatus = (typeof statuses)[number];

export const statusLabels: Record<EnquiryStatus, string> = {
  new: 'New',
  reviewing: 'Reviewing',
  quoted: 'Quoted',
  won: 'Won',
  lost: 'Lost',
};

export const statusTone: Record<EnquiryStatus, string> = {
  new: 'bg-rosegold/20 text-clay',
  reviewing: 'bg-sand text-ink/70',
  quoted: 'bg-moss/15 text-moss',
  won: 'bg-ink text-bone',
  lost: 'bg-ink/10 text-ash',
};

export function isStatus(value: string | null | undefined): value is EnquiryStatus {
  return Boolean(value) && (statuses as readonly string[]).includes(value!);
}

export function formatDate(value: Date | string | null | undefined): string {
  if (!value) return '—';
  const date = value instanceof Date ? value : new Date(value);
  if (Number.isNaN(date.getTime())) return '—';
  return date.toLocaleDateString('en-GB', {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
  });
}

export function formatDateTime(value: Date | string | null | undefined): string {
  if (!value) return '—';
  const date = value instanceof Date ? value : new Date(value);
  if (Number.isNaN(date.getTime())) return '—';
  return `${formatDate(date)}, ${date.toLocaleTimeString('en-GB', {
    hour: '2-digit',
    minute: '2-digit',
  })}`;
}

export function slugify(input: string): string {
  return input
    .normalize('NFKD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .trim()
    .replace(/['’]/g, '')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .slice(0, 80);
}

export function toDate(value: unknown): Date {
  const date = value instanceof Date ? value : new Date(String(value));
  return Number.isNaN(date.getTime()) ? new Date() : date;
}
