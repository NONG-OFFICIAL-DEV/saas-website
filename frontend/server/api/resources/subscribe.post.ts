import { newsletterSubscribeSchema, type NewsletterSubscribeResult } from '#shared/utils/resourcesSchema'

// Mirrors server/api/contact.post.ts's "never claim success unless
// confirmed" rule. No specific email service provider was given, so this
// posts to a generic configurable webhook URL (point it at your ESP's
// webhook, or a Zapier/Make bridge to one) rather than hardcoding one
// provider's SDK — see nuxt.config.ts `newsletterWebhookUrl` / README.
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

export default defineEventHandler(async (event): Promise<NewsletterSubscribeResult> => {
  const ip = getRequestIP(event, { xForwardedFor: true }) ?? 'unknown'
  if (isRateLimited(ip)) {
    setResponseStatus(event, 429)
    return { success: false, message: 'Too many attempts — please wait a few minutes and try again.' }
  }

  const body = await readBody(event)
  const parsed = newsletterSubscribeSchema.safeParse({
    email: typeof body?.email === 'string' ? body.email : ''
  })

  if (!parsed.success) {
    setResponseStatus(event, 400)
    return { success: false, message: parsed.error.issues[0]?.message ?? 'Invalid email address.' }
  }

  const config = useRuntimeConfig(event)
  if (!config.newsletterWebhookUrl) {
    // TODO: set NUXT_NEWSLETTER_WEBHOOK_URL (see .env.example / README)
    // before this goes live.
    console.error('[resources] Cannot subscribe — newsletterWebhookUrl is not configured.')
    setResponseStatus(event, 500)
    return {
      success: false,
      message: 'Signups aren\'t connected yet. Please try again later.'
    }
  }

  try {
    await $fetch(config.newsletterWebhookUrl, {
      method: 'POST',
      body: { email: parsed.data.email }
    })
    return { success: true }
  } catch (error) {
    console.error('[resources] Failed to reach newsletter webhook:', error)
    setResponseStatus(event, 500)
    return {
      success: false,
      message: 'Something went wrong and you were not subscribed. Please try again.'
    }
  }
})
