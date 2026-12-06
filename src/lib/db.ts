import { neon } from '@neondatabase/serverless';
import { drizzle, type NeonHttpDatabase } from 'drizzle-orm/neon-http';
import { DATABASE_URL, DATABASE_URL_POOLED } from 'astro:env/server';
import * as schema from './schema';

type Database = NeonHttpDatabase<typeof schema>;

let client: Database | null = null;

/**
 * Neon hands out two connection strings for the same database: a PgBouncer
 * endpoint (host contains `-pooler`) meant for app traffic, and a direct one.
 * Pick the pooler when it exists, whichever name it arrived under.
 */
function connectionString(): string | undefined {
  const candidates = [DATABASE_URL_POOLED, DATABASE_URL].filter(
    (value): value is string => Boolean(value),
  );
  return candidates.find((value) => value.includes('-pooler')) ?? candidates[0];
}

/**
 * Lazy singleton. The HTTP driver opens no sockets, so it is safe on
 * serverless: each query is one HTTPS request. Returns null when the database
 * has not been configured yet, so the site still builds and runs without it.
 */
export function getDb(): Database | null {
  const url = connectionString();
  if (!url) return null;
  if (!client) client = drizzle(neon(url), { schema });
  return client;
}
