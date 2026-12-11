<template>
  <section id="telegram" class="nx-section nx-telegram-band">
    <div class="nx-container nx-telegram-band__inner">
      <div class="nx-reveal">
        <h2 class="nx-telegram-band__title">{{ t('contact.telegram.title') }}</h2>
        <p class="nx-telegram-band__lead">
          {{ t('contact.telegram.lead') }}
        </p>
      </div>

      <a v-if="footer.telegram_url" :href="footer.telegram_url" class="nx-btn nx-btn--outline nx-reveal">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" aria-hidden="true">
          <path d="M22 2 2 10l7 3 2 7 3-4 6 4Z" stroke-linecap="round" stroke-linejoin="round" />
        </svg>
        @{{ footer.telegram_handle }}
      </a>
    </div>
  </section>
</template>

<script setup lang="ts">
  const { t } = useI18n()

  // Own useAsyncData key — see the comment in NxAboutCta.vue for why this
  // can't share a key with NxContactInfoList.vue's own fetchFooter() call.
  const siteContent = useSiteContentStore()
  await useAsyncData('telegram-band-content', () => siteContent.fetchFooter())
  const footer = computed(() => siteContent.footer)
</script>

<style scoped>
  .nx-telegram-band__inner {
    display: flex;
    align-items: center;
    justify-content: space-between;
    flex-wrap: wrap;
    gap: 24px;
  }

  .nx-telegram-band__title {
    font-size: clamp(1.5rem, 3.5vw, 2.5rem);
    margin: 0 0 10px;
  }
  .nx-telegram-band__lead {
    margin: 0;
  }

  .nx-telegram-band__inner svg {
    width: 18px;
    height: 18px;
  }
</style>
