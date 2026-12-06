#!/usr/bin/env node
/**
 * Copies the markdown project files into `site_projects` once, so the admin
 * editor and the public pages have a database to work from.
 *
 *   npm run db:seed
 *
 * Safe to re-run: existing slugs are left untouched.
 */
import { neon } from '@neondatabase/serverless';
import { readdir, readFile } from 'node:fs/promises';
import { join } from 'node:path';

const url =
  process.env.DATABASE_URL_UNPOOLED ??
  process.env.DATABASE_URL ??
  process.env.DATABASE_URL_POOLED;

if (!url) {
  console.error('No DATABASE_URL in the environment. Run: npm run db:seed');
  process.exit(1);
}

const DIR = join(process.cwd(), 'src/content/projects');

const stripQuotes = (value) =>
  value.replace(/^["'](.*)["']$/, '$1').trim();

function parseFrontmatter(raw) {
  const match = raw.match(/^---\r?\n([\s\S]*?)\r?\n---\r?\n?([\s\S]*)$/);
  if (!match) throw new Error('Missing frontmatter');

  const [, yaml, body] = match;
  const data = {};
  const gallery = [];
  let listKey = null;
  let current = null;

  for (const line of yaml.split(/\r?\n/)) {
    if (!line.trim() || line.trim().startsWith('#')) continue;

    if (!/^\s/.test(line)) {
      const [key, ...rest] = line.split(':');
      const value = rest.join(':').trim();
      listKey = value === '' ? key.trim() : null;
      current = null;
      if (value !== '') data[key.trim()] = stripQuotes(value);
      continue;
    }

    if (listKey !== 'gallery') continue;
    const text = line.trim();

    if (text.startsWith('- ')) {
      const [key, ...rest] = text.slice(2).split(':');
      current = { [key.trim()]: stripQuotes(rest.join(':').trim()) };
      gallery.push(current);
    } else if (current) {
      const [key, ...rest] = text.split(':');
      current[key.trim()] = stripQuotes(rest.join(':').trim());
    }
  }

  return { data, gallery, body: body.trim() };
}

const sql = neon(url);
const files = (await readdir(DIR)).filter((file) => file.endsWith('.md'));

let inserted = 0;

for (const file of files) {
  const slug = file.replace(/\.md$/, '');
  const { data, gallery, body } = parseFrontmatter(
    await readFile(join(DIR, file), 'utf8'),
  );

  const result = await sql`
    insert into site_projects
      (slug, title, location, year, discipline, summary, body, cover, cover_alt,
       gallery, featured, published, position)
    values
      (${slug}, ${data.title}, ${data.location ?? ''}, ${Number(data.year)},
       ${data.discipline ?? 'Residential'}, ${data.summary ?? ''}, ${body},
       ${data.cover ?? null}, ${data.coverAlt ?? ''},
       ${JSON.stringify(gallery)}::jsonb, ${data.featured === 'true'},
       true, ${Number(data.order ?? 0)})
    on conflict (slug) do nothing
    returning slug
  `;

  if (result.length > 0) {
    inserted += 1;
    console.log(`seeded ${slug}`);
  } else {
    console.log(`skipped ${slug} (already present)`);
  }
}

console.log(`\n${inserted} of ${files.length} projects seeded.`);
