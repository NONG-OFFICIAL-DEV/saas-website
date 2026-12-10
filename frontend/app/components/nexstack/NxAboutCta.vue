<template>
  <section class="nx-section nx-about-cta">
    <div class="nx-container nx-about-cta__grid nx-reveal">
      <h2 class="nx-about-cta__title">
        <span class="nx-about-cta__line">{{ t('about.cta.title_line1') }}</span>
        <span class="nx-about-cta__line nx-about-cta__accent">{{ t('about.cta.title_line2') }}</span>
      </h2>

      <div class="nx-about-cta__side">
        <p class="nx-about-cta__lead">
          {{ t('about.cta.lead') }}
        </p>
        <a :href="localePath('/contact')" class="nx-btn nx-btn--primary">{{ t('about.cta.button') }} <NxArrowIcon /></a>
        <p class="nx-mono nx-about-cta__email">{{ t('about.cta.email_placeholder') }}</p>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
  const { t } = useI18n()
  const localePath = useLocalePath()
</script>

<style scoped>
  .nx-about-cta.nx-section {
    padding: 108px 0;
  }

  .nx-about-cta__grid {
    display: grid;
    grid-template-columns: 1.7fr 1fr;
    gap: 48px;
    align-items: start;
  }

  .nx-about-cta__title {
    font-size: clamp(2.875rem, 7vw, 7rem);
    line-height: 0.9;
    margin: 0;
  }
  .nx-about-cta__line {
    display: block;
  }
  .nx-about-cta__accent {
    color: var(--nx-orange);
  }

  .nx-about-cta__side {
    max-width: 380px;
  }
  .nx-about-cta__lead {
    margin: 0 0 24px;
    font-size: 16px;
  }
  .nx-about-cta__email {
    margin: 16px 0 0;
  }

  @media (max-width: 860px) {
    .nx-about-cta__grid {
      grid-template-columns: 1fr;
    }
    .nx-about-cta__side {
      max-width: none;
    }
  }
</style>
