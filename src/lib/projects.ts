import { getCollection } from 'astro:content';
import { eq, like } from 'drizzle-orm';
import { getDb } from './db';
import { siteProjects, siteSettings } from './schema';
import { isSampleImage, normalizeGallery, type ProjectMedia } from './media';
import { translateMany, type TranslationInput } from './translate';
import type { Locale } from './i18n';
import { marked } from 'marked';

export type SiteProject = {
  slug: string;
  title: string;
  location: string;
  year: number;
  discipline: string;
  summary: string;
  body: string;
  translatedBodyHtml?: string;
  cover: string | null;
  coverAlt: string;
  gallery: ProjectMedia[];
  featured: boolean;
  position: number;
  published: boolean;
};

const redirectPrefix = 'project_redirect:';

export function projectRedirectKey(slug: string): string {
  return `${redirectPrefix}${slug}`;
}

/** Follow previous project addresses to the current one after a title change. */
export async function getProjectRedirect(slug: string): Promise<string | null> {
  const db = getDb();
  if (!db) return null;
  try {
    const seen = new Set([slug]);
    let current = slug;
    for (let i = 0; i < 12; i++) {
      const [row] = await db.select({ value: siteSettings.value }).from(siteSettings)
        .where(eq(siteSettings.key, projectRedirectKey(current))).limit(1);
      if (!row?.value || seen.has(row.value)) return current === slug ? null : current;
      current = row.value;
      seen.add(current);
    }
    return current;
  } catch (error) {
    console.error('[projects] could not read project redirect', error);
    return null;
  }
}

const fromRow = (row: typeof siteProjects.$inferSelect): SiteProject => ({
  slug: row.slug,
  title: row.title,
  location: row.location,
  year: row.year,
  discipline: row.discipline,
  summary: row.summary,
  body: row.body,
  cover: isSampleImage(row.cover) ? null : row.cover,
  coverAlt: isSampleImage(row.cover) ? '' : row.coverAlt,
  gallery: normalizeGallery(row.gallery),
  featured: row.featured,
  position: row.position,
  published: row.published,
});

/** Starter projects remain editable until a database row overrides each slug. */
export async function getStarterProjects(): Promise<SiteProject[]> {
  const entries = await getCollection('projects');

  return entries.map((entry) => ({
    slug: entry.id,
    title: entry.data.title,
    location: entry.data.location,
    year: entry.data.year,
    discipline: entry.data.discipline,
    summary: entry.data.summary,
    body: entry.body ?? '',
    cover: isSampleImage(entry.data.cover) ? null : entry.data.cover ?? null,
    coverAlt: isSampleImage(entry.data.cover) ? '' : entry.data.coverAlt,
    gallery: normalizeGallery(entry.data.gallery),
    featured: entry.data.featured,
    position: entry.data.order,
    published: true,
  }));
}

export async function getProjects({
  includeDrafts = false,
}: { includeDrafts?: boolean } = {}): Promise<SiteProject[]> {
  const db = getDb();
  const starters = await getStarterProjects();

  if (db) {
    try {
      const [rows, redirects] = await Promise.all([
        db.select().from(siteProjects).orderBy(siteProjects.position, siteProjects.year),
        db.select({ key: siteSettings.key }).from(siteSettings)
          .where(like(siteSettings.key, `${redirectPrefix}%`)),
      ]);

      const overrides = new Map(rows.map((row) => [row.slug, fromRow(row)]));
      const starterSlugs = new Set(starters.map((project) => project.slug));
      const movedStarters = new Set(redirects.map((row) => row.key.slice(redirectPrefix.length)));
      return [
        ...starters.filter((project) => !movedStarters.has(project.slug))
          .map((project) => overrides.get(project.slug) ?? project),
        ...rows.filter((row) => !starterSlugs.has(row.slug)).map(fromRow),
      ]
        .filter((project) => includeDrafts || project.published)
        .sort((a, b) => a.position - b.position || b.year - a.year);
    } catch (error) {
      console.error('[projects] falling back to markdown files', error);
    }
  }

  return starters
    .filter((project) => includeDrafts || project.published)
    .sort((a, b) => a.position - b.position || b.year - a.year);
}

export async function getProject(slug: string): Promise<SiteProject | null> {
  const projects = await getProjects({ includeDrafts: true });
  return projects.find((project) => project.slug === slug) ?? null;
}

/** Localize every visitor-visible project field, keeping slugs and media URLs stable. */
export async function localizeProjects(
  projects: SiteProject[],
  locale: Locale,
): Promise<SiteProject[]> {
  if (locale === 'en' || projects.length === 0) return projects;
  const fields: (keyof Pick<SiteProject, 'title' | 'location' | 'discipline' | 'summary' | 'coverAlt'>)[] =
    ['title', 'location', 'discipline', 'summary', 'coverAlt'];
  const inputs: TranslationInput[] = [];
  for (const project of projects) {
    for (const field of fields) inputs.push({ text: project[field] });
    for (const shot of project.gallery) {
      inputs.push({ text: shot.alt }, { text: shot.caption });
    }
  }
  const output = await translateMany(locale, inputs);
  let index = 0;
  return projects.map((project) => {
    const translated = { ...project, gallery: project.gallery.map((shot) => ({ ...shot })) };
    for (const field of fields) translated[field] = output[index++];
    for (const shot of translated.gallery) {
      shot.alt = output[index++];
      shot.caption = output[index++];
    }
    return translated;
  });
}

/** DeepL's HTML mode preserves the Markdown rendering and its links. */
export async function localizeProjectBody(project: SiteProject, locale: Locale): Promise<SiteProject> {
  if (locale === 'en' || !project.body.trim()) return project;
  const html = marked.parse(project.body, { async: false }) as string;
  const [translatedBodyHtml] = await translateMany(locale, [{ text: html, format: 'html' }]);
  return { ...project, translatedBodyHtml };
}
