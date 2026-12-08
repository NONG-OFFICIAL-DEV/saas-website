<template>
  <div class="nx-page">
    <NxNavbar />
    <main>
      <section class="nx-error">
        <div class="nx-container nx-error__inner">
          <p class="nx-mono nx-mono--accent nx-error__eyebrow">
            Error {{ error?.statusCode ?? 404 }}
          </p>
          <h1 class="nx-error__title">
            {{ isNotFound ? 'Page not found.' : 'Something went wrong.' }}
          </h1>
          <p class="nx-error__desc">
            {{
              isNotFound
                ? "The page you're looking for doesn't exist or may have moved."
                : (error?.statusMessage ?? 'An unexpected error occurred.')
            }}
          </p>
          <div class="nx-error__actions">
            <a href="/" class="nx-btn nx-btn--primary" @click.prevent="handleGoHome">
              Back to home <NxArrowIcon />
            </a>
            <a href="/contact" class="nx-btn nx-btn--outline" @click.prevent="handleContact">Contact us</a>
          </div>
        </div>
      </section>
    </main>
    <NxFooter />
  </div>
</template>

<script setup lang="ts">
  import type { NuxtError } from '#app'

  const props = defineProps<{ error: NuxtError }>()

  useHead({
    link: [
      {
        rel: 'stylesheet',
        href: 'https://fonts.googleapis.com/css2?family=Manrope:wght@400;500;600;700;800&family=Inter:wght@400;500;600&family=JetBrains+Mono:wght@500&display=swap'
      }
    ]
  })

  const isNotFound = computed(() => props.error?.statusCode === 404)

  function handleGoHome() {
    clearError({ redirect: '/' })
  }
  function handleContact() {
    clearError({ redirect: '/contact' })
  }
</script>

<style scoped>
  .nx-error {
    min-height: 60vh;
    display: flex;
    align-items: center;
    padding: 96px 0;
  }

  .nx-error__inner {
    max-width: 640px;
  }

  .nx-error__eyebrow {
    margin: 0 0 20px;
  }

  .nx-error__title {
    font-family: var(--nx-font-heading);
    font-weight: 800;
    font-size: clamp(2.5rem, 6vw, 4.5rem);
    line-height: 0.95;
    letter-spacing: -0.02em;
    color: var(--nx-ink);
    margin: 0 0 20px;
  }

  .nx-error__desc {
    font-size: clamp(17px, 1.6vw, 20px);
    color: var(--nx-body);
    max-width: 44ch;
    margin: 0 0 40px;
  }

  .nx-error__actions {
    display: flex;
    flex-wrap: wrap;
    gap: 16px;
  }
</style>
