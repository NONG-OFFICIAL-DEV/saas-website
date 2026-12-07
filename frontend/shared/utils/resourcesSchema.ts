import { z } from 'zod'

// Single source of truth for Resources (blog) frontmatter — imported by
// `server/utils/resources.ts` (validates every markdown file's frontmatter
// at read time) and by any client code that wants the category list/labels.
// Lives in `shared/` so Nuxt auto-imports it into both app and server.
//
// There's no article page — posts only ever appear as rows in the listing
// that expand in place, so this schema has no fields that only an article
// template would need (no `accent`, no `related`).

export const resourceCategories = ['guides', 'development', 'design', 'business'] as const
export type ResourceCategory = (typeof resourceCategories)[number]

export const resourceCategoryLabels: Record<ResourceCategory, string> = {
  guides: 'Guides',
  development: 'Development',
  design: 'Design',
  business: 'Business'
}

export const resourceFrontmatterSchema = z.object({
  title: z.string().min(1),
  slug: z.string().min(1),
  excerpt: z.string().min(1),
  category: z.enum(resourceCategories),
  // YAML parses an unquoted `date: 2026-11-20` as a native Date, not a
  // string — gray-matter's YAML parsing does this regardless of whether
  // the content author remembers to quote it, so both shapes are accepted
  // and normalized to an ISO string here rather than relying on content
  // authors to quote every date.
  date: z
    .union([z.string().min(1), z.date()])
    .transform((value) => (value instanceof Date ? value.toISOString() : value)),
  // Minutes — computed from word count at read time if the file omits it.
  readingTime: z.number().positive().optional(),
  featured: z.boolean().optional().default(false),
  cover: z.string().optional()
})

export type ResourceFrontmatter = z.infer<typeof resourceFrontmatterSchema>

// What getAllResourcePosts() / the listing API return — `preview` is a
// short plain-text snippet (the body's first real paragraph) shown when a
// row expands in place; there's no rendered HTML body anywhere.
export interface ResourceSummary extends ResourceFrontmatter {
  readingTime: number
  preview: string
}

export const newsletterSubscribeSchema = z.object({
  email: z
    .string()
    .trim()
    .min(1, 'Please enter your email address.')
    .email('That email address looks incomplete. Check it and try again.')
})

export type NewsletterSubscribeResult =
  | { success: true }
  | { success: false; message: string }
