import { z } from 'zod';

export const projectTypes = [
  'New build',
  'Renovation',
  'Interior design',
  'Commercial',
  'Other',
] as const;

export const budgetBands = [
  '$1,000–$2,500',
  '$2,500–$5,000',
  '$5,000–$10,000',
  '$10,000–$15,000',
  '$15,000–$20,000',
  '$20,000+',
  'Not sure yet',
] as const;

export const timelines = [
  'As soon as possible',
  'Within 1 week',
  'Within 15 days',
  'Within 1 month',
  'Within 3 months',
  'Within 6 months',
  'Within 1 year',
] as const;

const optionalText = (max: number) =>
  z
    .string()
    .trim()
    .max(max)
    .optional()
    .transform((value) => (value === '' ? undefined : value));

export const uploadSchema = z.object({
  url: z.url(),
  pathname: z.string().min(1).max(1024),
  filename: z.string().min(1).max(255),
  mime: z.string().min(1).max(150),
  bytes: z.number().int().nonnegative().max(60 * 1024 * 1024),
});

export const submissionSchema = z.object({
  name: z.string().trim().min(2, 'Tell us your name').max(120),
  email: z.email('A valid email, so we can reply'),
  phone: optionalText(40),
  projectType: z.enum(projectTypes),
  location: optionalText(160),
  areaSqft: z.coerce.number().int().min(0).max(2_000_000).optional(),
  budgetBand: z.enum(budgetBands).optional(),
  timeline: z.enum(timelines).optional(),
  message: z
    .string()
    .trim()
    .min(20, 'A few sentences about the project, please')
    .max(4000),
  files: z.array(uploadSchema).max(10).default([]),
});

export type Submission = z.infer<typeof submissionSchema>;

/** Field-keyed error messages the form can render inline. */
export function fieldErrors(error: z.ZodError): Record<string, string> {
  const out: Record<string, string> = {};
  for (const issue of error.issues) {
    const key = issue.path.join('.') || 'form';
    if (!out[key]) out[key] = issue.message;
  }
  return out;
}
