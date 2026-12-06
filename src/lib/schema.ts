import { sql } from 'drizzle-orm';
import type { ProjectMedia } from './media';
import {
  boolean,
  index,
  integer,
  jsonb,
  pgTable,
  text,
  timestamp,
  uuid,
} from 'drizzle-orm/pg-core';

/** One row per enquiry, whether it arrived through the web form or WhatsApp. */
export const projects = pgTable(
  'projects',
  {
    id: uuid('id').primaryKey().defaultRandom(),
    ref: text('ref').notNull().unique(),
    name: text('name').notNull(),
    email: text('email').notNull(),
    phone: text('phone'),
    projectType: text('project_type').notNull(),
    location: text('location'),
    areaSqft: integer('area_sqft'),
    budgetBand: text('budget_band'),
    timeline: text('timeline'),
    message: text('message'),
    status: text('status').notNull().default('new'),
    source: text('source').notNull().default('web'),
    createdAt: timestamp('created_at', { withTimezone: true })
      .notNull()
      .defaultNow(),
  },
  (table) => [index('projects_created_at_idx').on(table.createdAt)],
);

/** Files the client attached to a brief. Stored in Vercel Blob. */
export const projectFiles = pgTable(
  'project_files',
  {
    id: uuid('id').primaryKey().defaultRandom(),
    projectId: uuid('project_id')
      .notNull()
      .references(() => projects.id, { onDelete: 'cascade' }),
    storageKey: text('storage_key').notNull(),
    url: text('url').notNull(),
    filename: text('filename').notNull(),
    mime: text('mime').notNull(),
    bytes: integer('bytes').notNull(),
    kind: text('kind').notNull().default('attachment'),
    createdAt: timestamp('created_at', { withTimezone: true })
      .notNull()
      .defaultNow(),
  },
  (table) => [index('project_files_project_id_idx').on(table.projectId)],
);

/**
 * WhatsApp Cloud API messages, once that is wired up. `projectId` stays null
 * until an incoming message quotes a reference number that matches a row.
 */
export const waMessages = pgTable(
  'wa_messages',
  {
    id: uuid('id').primaryKey().defaultRandom(),
    waId: text('wa_id').notNull(),
    projectId: uuid('project_id').references(() => projects.id, {
      onDelete: 'set null',
    }),
    direction: text('direction').notNull(),
    body: text('body'),
    mediaKey: text('media_key'),
    createdAt: timestamp('created_at', { withTimezone: true })
      .notNull()
      .defaultNow(),
  },
  (table) => [index('wa_messages_wa_id_idx').on(table.waId)],
);

/**
 * Public portfolio entries, edited from /admin/content. The site reads these at
 * build time, so an edit goes live on the next deploy.
 */
export const siteProjects = pgTable(
  'site_projects',
  {
    id: uuid('id').primaryKey().defaultRandom(),
    slug: text('slug').notNull().unique(),
    title: text('title').notNull(),
    location: text('location').notNull().default(''),
    year: integer('year').notNull(),
    discipline: text('discipline').notNull().default('Residential'),
    summary: text('summary').notNull().default(''),
    body: text('body').notNull().default(''),
    cover: text('cover'),
    coverAlt: text('cover_alt').notNull().default(''),
    gallery: jsonb('gallery')
      .$type<ProjectMedia[]>()
      .notNull()
      .default(sql`'[]'::jsonb`),
    featured: boolean('featured').notNull().default(false),
    published: boolean('published').notNull().default(true),
    position: integer('position').notNull().default(0),
    updatedAt: timestamp('updated_at', { withTimezone: true })
      .notNull()
      .defaultNow(),
  },
  (table) => [index('site_projects_position_idx').on(table.position)],
);

/** Studio details edited from /admin/settings, one row per field. */
export const siteSettings = pgTable('site_settings', {
  key: text('key').primaryKey(),
  value: text('value').notNull().default(''),
  updatedAt: timestamp('updated_at', { withTimezone: true })
    .notNull()
    .defaultNow(),
});

/** Follow-up log: calls made, quotes sent, decisions taken. */
export const projectNotes = pgTable(
  'project_notes',
  {
    id: uuid('id').primaryKey().defaultRandom(),
    projectId: uuid('project_id')
      .notNull()
      .references(() => projects.id, { onDelete: 'cascade' }),
    body: text('body').notNull(),
    createdAt: timestamp('created_at', { withTimezone: true })
      .notNull()
      .defaultNow(),
  },
  (table) => [index('project_notes_project_id_idx').on(table.projectId)],
);
