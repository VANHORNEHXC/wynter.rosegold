import { getCollection } from 'astro:content';
import { getDb } from './db';
import { siteProjects } from './schema';

export type GalleryImage = { src: string; alt: string };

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
  gallery: GalleryImage[];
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
  cover: row.cover,
  coverAlt: row.coverAlt,
  gallery: row.gallery ?? [],
  featured: row.featured,
  position: row.position,
  published: row.published,
});

/** Markdown files remain the fallback when the database has no rows yet. */
async function fromContent(): Promise<SiteProject[]> {
  const entries = await getCollection('projects');

  return entries.map((entry) => ({
    slug: entry.id,
    title: entry.data.title,
    location: entry.data.location,
    year: entry.data.year,
    discipline: entry.data.discipline,
    summary: entry.data.summary,
    body: entry.body ?? '',
    cover: entry.data.cover ?? null,
    coverAlt: entry.data.coverAlt,
    gallery: entry.data.gallery,
    featured: entry.data.featured,
    position: entry.data.order,
    published: true,
  }));
}

export async function getProjects({
  includeDrafts = false,
}: { includeDrafts?: boolean } = {}): Promise<SiteProject[]> {
  const db = getDb();

  if (db) {
    try {
      const rows = await db
        .select()
        .from(siteProjects)
        .orderBy(siteProjects.position, siteProjects.year);

      if (rows.length > 0) {
        return rows
          .filter((row) => includeDrafts || row.published)
          .map(fromRow);
      }
    } catch (error) {
      console.error('[projects] falling back to markdown files', error);
    }
  }

  const entries = await fromContent();
  return entries
    .filter((project) => includeDrafts || project.published)
    .sort((a, b) => a.position - b.position || b.year - a.year);
}

export async function getProject(slug: string): Promise<SiteProject | null> {
  const projects = await getProjects({ includeDrafts: true });
  return projects.find((project) => project.slug === slug) ?? null;
}
