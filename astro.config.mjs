import { defineConfig, envField } from 'astro/config';
import vercel from '@astrojs/vercel';
import tailwindcss from '@tailwindcss/vite';

export default defineConfig({
  site: 'https://wynterrosegold.com',

  // Static by default: every page is prebuilt. The two API routes opt out
  // with `export const prerender = false` and run as Vercel Functions.
  output: 'static',
  compressHTML: true,
  adapter: vercel(),

  vite: {
    plugins: [tailwindcss()],
  },

  env: {
    schema: {
      // Neon pooled connection string. Optional so `npm run dev` and
      // `npm run build` work before the database exists; the intake routes
      // return a clear 503 until it is set.
      DATABASE_URL: envField.string({ context: 'server', access: 'secret', optional: true }),
      // Same database, PgBouncer endpoint (host contains "-pooler").
      // Preferred for app traffic when present.
      DATABASE_URL_POOLED: envField.string({
        context: 'server',
        access: 'secret',
        optional: true,
      }),

      // Public Blob store used for intake attachments and portfolio media.
      BLOB_READ_WRITE_TOKEN: envField.string({ context: 'server', access: 'secret', optional: true }),

      // New-submission notifications (Resend).
      RESEND_API_KEY: envField.string({ context: 'server', access: 'secret', optional: true }),
      INTAKE_NOTIFY_TO: envField.string({ context: 'server', access: 'secret', optional: true }),
      INTAKE_NOTIFY_FROM: envField.string({ context: 'server', access: 'secret', optional: true }),

      // International format, digits only, e.g. "60123456789".
      // Empty hides the WhatsApp buttons.
      PUBLIC_WHATSAPP_NUMBER: envField.string({
        context: 'client',
        access: 'public',
        optional: true,
        default: '',
      }),

      // Studio admin at /admin. Credentials live in .env, never in the repo.
      ADMIN_EMAIL: envField.string({ context: 'server', access: 'secret', optional: true }),
      ADMIN_PASSWORD: envField.string({
        context: 'server',
        access: 'secret',
        optional: true,
      }),
      // Signs the session cookie. Rotating it signs everyone out.
      ADMIN_SESSION_SECRET: envField.string({
        context: 'server',
        access: 'secret',
        optional: true,
      }),
      // Vercel deploy hook the admin calls after editing content.
      VERCEL_DEPLOY_HOOK_URL: envField.string({
        context: 'server',
        access: 'secret',
        optional: true,
      }),
    },
  },
});
