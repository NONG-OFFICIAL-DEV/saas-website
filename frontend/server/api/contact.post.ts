import nodemailer from 'nodemailer'
import {
  contactSchema,
  normalizeContactInput,
  toFieldErrors,
  type ContactSubmitResult
} from '#shared/utils/contactSchema'

// Very small in-memory limiter — fine for the "basic rate limiting" this
// brief asks for, not a substitute for a real distributed limiter behind a
// CDN/WAF. Resets whenever the server process restarts, and only protects
// a single instance; if this is ever deployed behind multiple Nitro
// instances, replace with a shared store (Redis, etc.) instead.
const RATE_LIMIT_WINDOW_MS = 10 * 60 * 1000
const RATE_LIMIT_MAX = 5
const submissionsByIp = new Map<string, number[]>()

function isRateLimited(ip: string): boolean {
  const now = Date.now()
  const timestamps = (submissionsByIp.get(ip) ?? []).filter(
    (t) => now - t < RATE_LIMIT_WINDOW_MS
  )
  timestamps.push(now)
  submissionsByIp.set(ip, timestamps)
  return timestamps.length > RATE_LIMIT_MAX
}

export default defineEventHandler(async (event): Promise<ContactSubmitResult> => {
  const ip = getRequestIP(event, { xForwardedFor: true }) ?? 'unknown'
  if (isRateLimited(ip)) {
    setResponseStatus(event, 429)
    return {
      success: false,
      message: 'contact.errors.rate_limited'
    }
  }

  const body = await readBody(event)
  const parsed = contactSchema.safeParse(normalizeContactInput(body))
  // Not part of the validated schema (it's metadata, not a form field) —
  // read directly off the raw body, falling back to English. Only ever
  // used for the human reading the notification email, never echoed back
  // to the client or used to pick a response message (this route has no
  // i18n context to translate one).
  const submittedLocale = typeof body?.locale === 'string' && body.locale ? body.locale : 'en'

  if (!parsed.success) {
    setResponseStatus(event, 400)
    return {
      success: false,
      message: 'contact.errors.needs_attention',
      fieldErrors: toFieldErrors(parsed.error)
    }
  }

  const values = parsed.data

  // Honeypot tripped — a real visitor never fills or even sees this field
  // (see NxContactForm.vue). Respond as if it succeeded so whatever
  // scraped the form doesn't learn to work around the trap, but don't
  // actually send anything.
  if (values.website) {
    return { success: true }
  }

  const config = useRuntimeConfig(event)
  const missingEnv = (
    [
      ['contactToEmail', config.contactToEmail],
      ['smtpHost', config.smtpHost],
      ['smtpUser', config.smtpUser],
      ['smtpPass', config.smtpPass],
      ['smtpFrom', config.smtpFrom]
    ] as const
  )
    .filter(([, value]) => !value)
    .map(([key]) => key)

  if (missingEnv.length > 0) {
    // TODO: set these in .env (see .env.example) before this goes live —
    // until then the form is validated end-to-end but intentionally
    // refuses to claim a message was sent, per the brief's "never claim a
    // message was sent unless the server confirmed it."
    console.error(
      `[contact] Cannot send — missing env var(s): ${missingEnv.join(', ')}. See .env.example.`
    )
    setResponseStatus(event, 500)
    return {
      success: false,
      message: 'contact.errors.network'
    }
  }

  try {
    const transporter = nodemailer.createTransport({
      host: config.smtpHost,
      port: Number(config.smtpPort) || 587,
      secure: Number(config.smtpPort) === 465,
      auth: { user: config.smtpUser, pass: config.smtpPass }
    })

    const projectTypeLabel =
      PROJECT_TYPE_LABELS[values.projectType] ?? values.projectType

    await transporter.sendMail({
      from: config.smtpFrom,
      to: config.contactToEmail,
      replyTo: values.email,
      subject: `New project inquiry from ${values.name}`,
      text: [
        `Name: ${values.name}`,
        `Email: ${values.email}`,
        values.company ? `Company: ${values.company}` : null,
        `Project type: ${projectTypeLabel}`,
        values.budget ? `Budget: ${values.budget}` : null,
        // Lets the person replying know which language the visitor used
        // the site in, so they can reply in kind — this route has no i18n
        // context itself, so it can only pass the locale code along, not
        // translate anything.
        `Submitted locale: ${submittedLocale}`,
        '',
        values.description
      ]
        .filter((line) => line !== null)
        .join('\n')
    })

    return { success: true }
  } catch (error) {
    console.error('[contact] Failed to send email:', error)
    setResponseStatus(event, 500)
    return {
      success: false,
      message: 'contact.errors.network'
    }
  }
})

const PROJECT_TYPE_LABELS: Record<string, string> = {
  website: 'Website Development',
  software: 'Software & System Development',
  mobile: 'Mobile App Development',
  design: 'UI/UX Design',
  other: 'Other'
}
