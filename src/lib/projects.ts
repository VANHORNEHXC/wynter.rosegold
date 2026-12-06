import { getCollection } from 'astro:content';
import { getDb } from './db';
import { siteProjects } from './schema';
import { isSampleImage, normalizeGallery, type ProjectMedia } from './media';

export type SiteProject = {
  slug: string;
  title: string;
  location: string;
  year: number;
  discipline: string;
  summary: string;
  body: string;
  cover: string | null;
  coverAlt: string;
  gallery: ProjectMedia[];
  featured: boolean;
  position: number;
  published: boolean;
};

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
      const rows = await db
        .select()
        .from(siteProjects)
        .orderBy(siteProjects.position, siteProjects.year);

      const overrides = new Map(rows.map((row) => [row.slug, fromRow(row)]));
      const starterSlugs = new Set(starters.map((project) => project.slug));
      return [
        ...starters.map((project) => overrides.get(project.slug) ?? project),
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
