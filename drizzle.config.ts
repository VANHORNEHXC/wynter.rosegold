import { defineConfig } from 'drizzle-kit';

// Migrations need session state, so never the PgBouncer pooler. Accept the
// direct string under any of the names Neon/Vercel hand it out as.
const candidates = [
  process.env.DATABASE_URL_UNPOOLED,
  process.env.DATABASE_URL,
  process.env.DATABASE_URL_POOLED,
].filter((value): value is string => Boolean(value));

const url =
  candidates.find((value) => !value.includes('-pooler')) ?? candidates[0] ?? '';

export default defineConfig({
  schema: './src/lib/schema.ts',
  out: './drizzle',
  dialect: 'postgresql',
  dbCredentials: { url },
  verbose: true,
  strict: true,
});
