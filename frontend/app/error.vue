<template>
  <div class="nx-page">
    <NxNavbar />
    <main>
      <section class="nx-error">
        <div class="nx-container nx-error__inner">
          <p class="nx-mono nx-mono--accent nx-error__eyebrow">
            {{ t('error.eyebrow', { code: error?.statusCode ?? 404 }) }}
          </p>
          <h1 class="nx-error__title">
            {{ isNotFound ? t('error.not_found_title') : t('error.generic_title') }}
          </h1>
          <p class="nx-error__desc">
            {{ isNotFound ? t('error.not_found_desc') : (error?.statusMessage || t('error.generic_desc')) }}
          </p>
          <div class="nx-error__actions">
            <a :href="localePath('/')" class="nx-btn nx-btn--primary" @click.prevent="handleGoHome">
              {{ t('error.back_home') }} <NxArrowIcon />
            </a>
            <a :href="localePath('/contact')" class="nx-btn nx-btn--outline" @click.prevent="handleContact">{{
              t('error.contact_us')
            }}</a>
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

  const { t } = useI18n()
  const localePath = useLocalePath()

  useHead({
    link: [
      {
        rel: 'stylesheet',
        href: 'https://fonts.googleapis.com/css2?family=Manrope:wght@400;500;600;700;800&family=Inter:wght@400;500;600&family=JetBrains+Mono:wght@500&family=Kantumruy+Pro:wght@400;500;600;700&display=swap'
      }
    ]
  })

  const isNotFound = computed(() => props.error?.statusCode === 404)

  function handleGoHome() {
    clearError({ redirect: localePath('/') })
  }
  function handleContact() {
    clearError({ redirect: localePath('/contact') })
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
