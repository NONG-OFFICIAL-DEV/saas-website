<template>
  <section class="nx-section nx-email-signup">
    <div class="nx-container nx-email-signup__inner nx-reveal">
      <div>
        <h2 class="nx-email-signup__title">Get new posts by email.</h2>
        <p class="nx-email-signup__lead">
          One short email when I publish something new. No spam, and you can leave at any time.
        </p>
      </div>

      <form class="nx-email-signup__form" novalidate @submit.prevent="onSubmit">
        <label class="nx-email-signup__field">
          <span class="nx-mono">Email address</span>
          <input
            v-model="email"
            type="email"
            name="email"
            autocomplete="email"
            placeholder="you@example.com"
            :aria-invalid="status === 'error'"
            @input="status = 'idle'"
          />
        </label>
        <button type="submit" class="nx-btn nx-btn--primary" :disabled="status === 'loading'">
          {{ status === 'loading' ? 'Subscribing…' : 'Subscribe' }}
        </button>

        <p v-if="status === 'success'" class="nx-email-signup__note is-success" role="status">
          You're subscribed — thanks for reading.
        </p>
        <p v-else-if="status === 'error'" class="nx-email-signup__note is-error" role="alert">
          {{ errorMessage }}
        </p>
      </form>
    </div>
  </section>
</template>

<script setup lang="ts">
  import { newsletterSubscribeSchema, type NewsletterSubscribeResult } from '#shared/utils/resourcesSchema'

  const email = ref('')
  const status = ref<'idle' | 'loading' | 'success' | 'error'>('idle')
  const errorMessage = ref('')

  async function onSubmit() {
    const parsed = newsletterSubscribeSchema.safeParse({ email: email.value })
    if (!parsed.success) {
      status.value = 'error'
      errorMessage.value = parsed.error.issues[0]?.message ?? 'Please enter a valid email address.'
      return
    }

    status.value = 'loading'
    try {
      const result = await $fetch<NewsletterSubscribeResult>('/api/resources/subscribe', {
        method: 'POST',
        body: { email: parsed.data.email }
      })
      if (result.success) {
        status.value = 'success'
        email.value = ''
      } else {
        status.value = 'error'
        errorMessage.value = result.message
      }
    } catch {
      status.value = 'error'
      errorMessage.value = 'Something went wrong. Please try again.'
    }
  }
</script>

<style scoped>
  .nx-email-signup__inner {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 48px;
    align-items: start;
  }

  .nx-email-signup__title {
    font-size: clamp(2.125rem, 4vw, 3rem);
    margin: 0 0 16px;
  }
  .nx-email-signup__lead {
    margin: 0;
    max-width: 44ch;
  }

  .nx-email-signup__form {
    display: flex;
    flex-wrap: wrap;
    align-items: end;
    gap: 16px;
  }

  .nx-email-signup__field {
    display: flex;
    flex-direction: column;
    gap: 8px;
    flex: 1 1 260px;
  }
  .nx-email-signup__field input {
    border: none;
    border-bottom: 1.5px solid var(--nx-line);
    background: none;
    padding: 8px 0;
    font-size: 16px;
    color: var(--nx-ink);
    outline: none;
    transition: border-color 200ms ease;
  }
  .nx-email-signup__field input:focus {
    border-color: var(--nx-orange);
  }
  .nx-email-signup__field input[aria-invalid='true'] {
    border-color: var(--nx-orange);
  }

  .nx-email-signup__note {
    flex-basis: 100%;
    margin: 0;
    font-size: 14px;
  }
  .nx-email-signup__note.is-success {
    color: var(--nx-orange);
  }
  .nx-email-signup__note.is-error {
    color: var(--nx-body);
  }

  @media (max-width: 860px) {
    .nx-email-signup__inner {
      grid-template-columns: 1fr;
      gap: 24px;
    }
  }
</style>
