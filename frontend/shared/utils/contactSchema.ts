import { z } from 'zod'

// Single source of truth for the Contact page's inquiry form — imported by
// both `app/composables/useInquiryForm.ts` (client-side validation) and
// `server/api/contact.post.ts` (server-side validation, which must never
// trust the client). Lives in `shared/` so Nuxt auto-imports it into both
// the app and server contexts from the one file.

// `label` is an i18n key, not display text — NxContactForm.vue translates it
// via t() before handing options to NxSelect (which just renders whatever
// label string it's given, English or Khmer alike).
export const projectTypes = [
  { value: 'website', label: 'contact.project_types.website' },
  { value: 'software', label: 'contact.project_types.software' },
  { value: 'mobile', label: 'contact.project_types.mobile' },
  { value: 'design', label: 'contact.project_types.design' },
  { value: 'other', label: 'contact.project_types.other' }
] as const

export type ProjectType = (typeof projectTypes)[number]['value']

// Every validation message below is an i18n KEY, not display text — this
// schema is shared with server/api/contact.post.ts (no Nuxt i18n context
// there), so translation happens client-side only, in NxContactForm.vue,
// by running whichever key ends up in `errors`/`serverErrorMessage`
// through t(). Keep these in sync with the `contact.errors.*` keys in
// i18n/locales/{en,km}.json.
export const contactSchema = z.object({
  name: z.string().trim().min(1, 'contact.errors.name_required'),
  email: z
    .string()
    .trim()
    .min(1, 'contact.errors.email_required')
    .email('contact.errors.email_invalid'),
  company: z.string().trim(),
  projectType: z.string().min(1, 'contact.errors.project_type_required'),
  budget: z.string().trim(),
  description: z
    .string()
    .trim()
    .min(20, 'contact.errors.description_too_short'),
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
