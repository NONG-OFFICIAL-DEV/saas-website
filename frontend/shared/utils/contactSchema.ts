import { z } from 'zod'

// Single source of truth for the Contact page's inquiry form — imported by
// both `app/composables/useInquiryForm.ts` (client-side validation) and
// `server/api/contact.post.ts` (server-side validation, which must never
// trust the client). Lives in `shared/` so Nuxt auto-imports it into both
// the app and server contexts from the one file.

export const projectTypes = [
  { value: 'website', label: 'Website Development' },
  { value: 'software', label: 'Software & System Development' },
  { value: 'mobile', label: 'Mobile App Development' },
  { value: 'design', label: 'UI/UX Design' },
  { value: 'other', label: 'Other' }
] as const

export type ProjectType = (typeof projectTypes)[number]['value']

export const contactSchema = z.object({
  name: z.string().trim().min(1, 'Please tell me your name.'),
  email: z
    .string()
    .trim()
    .min(1, 'Please enter your email address.')
    .email('That email address looks incomplete. Check it and try again.'),
  company: z.string().trim(),
  projectType: z.string().min(1, 'Please choose a project type.'),
  budget: z.string().trim(),
  description: z
    .string()
    .trim()
    .min(20, 'Please add a few details about your project (at least 20 characters).'),
  // Honeypot — real visitors never see or fill this field in (see
  // NxContactForm.vue's visually-hidden markup); bots that blindly fill
  // every input usually do. Deliberately has NO length/format constraint
  // here — it must never fail validation (and so never leak field errors
  // or a 400 that would tip a bot off); `server/api/contact.post.ts`
  // checks it separately, after successful validation, and silently
  // fakes a success response instead of actually sending anything.
  website: z.string()
})

export type ContactFormValues = z.infer<typeof contactSchema>
export type ContactFieldName = keyof Omit<ContactFormValues, 'website'>
export type ContactFieldErrors = Partial<Record<ContactFieldName, string>>

/**
 * Every field defaults to '' for anything missing/non-string, so a
 * malformed or incomplete body (an empty `{}`, a bot skipping a field)
 * fails each field's own `.min()`/`.email()` check — with our own
 * message — instead of Zod's generic "expected string, received
 * undefined" base-type error, which would otherwise win first.
 */
export function normalizeContactInput(input: unknown): ContactFormValues {
  const body = (input ?? {}) as Record<string, unknown>
  const str = (value: unknown) => (typeof value === 'string' ? value : '')
  return {
    name: str(body.name),
    email: str(body.email),
    company: str(body.company),
    projectType: str(body.projectType),
    budget: str(body.budget),
    description: str(body.description),
    website: str(body.website)
  }
}

/** Flattens a Zod safeParse failure into one first-error-per-field map. */
export function toFieldErrors(error: z.ZodError<ContactFormValues>): ContactFieldErrors {
  const errors: ContactFieldErrors = {}
  for (const issue of error.issues) {
    const field = issue.path[0] as ContactFieldName | undefined
    if (field && !errors[field]) {
      errors[field] = issue.message
    }
  }
  return errors
}

// What `server/api/contact.post.ts` returns and `useInquiryForm` maps onto
// the page's default/error/success UI states — the client never infers
// success from a 2xx status alone, only from `success: true` here.
export type ContactSubmitResult =
  | { success: true }
  | { success: false; message: string; fieldErrors?: ContactFieldErrors }
