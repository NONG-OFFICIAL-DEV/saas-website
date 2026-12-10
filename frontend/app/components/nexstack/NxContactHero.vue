<template>
  <section class="nx-contact-hero">
    <div class="nx-container nx-contact-hero__inner">
      <p
        class="nx-mono nx-mono--accent nx-contact-hero__eyebrow nx-hero-anim"
        style="animation-delay: 0ms"
      >
        {{ t('contact.hero.eyebrow') }}
      </p>
      <h1 class="nx-contact-hero__title nx-hero-anim" style="animation-delay: 120ms">
        {{ t('contact.hero.title_line1') }}
        <span class="nx-contact-hero__accent">{{ t('contact.hero.title_accent') }}</span>
      </h1>
      <p class="nx-contact-hero__lead nx-hero-anim" style="animation-delay: 240ms">
        {{ t('contact.hero.lead') }}
      </p>
    </div>
  </section>
</template>

<script setup lang="ts">
  const { t } = useI18n()
</script>

<style scoped>
  .nx-contact-hero {
    padding: 56px 0 72px;
  }

  .nx-contact-hero__eyebrow {
    color: var(--nx-orange);
    margin: 0 0 24px;
  }

  .nx-contact-hero__title {
    font-size: clamp(3rem, 8.6vw, 8.5rem);
    line-height: 0.9;
    margin: 0 0 28px;
  }
  .nx-contact-hero__accent {
    color: var(--nx-orange);
  }

  .nx-contact-hero__lead {
    font-size: 19px;
    max-width: 52ch;
  }

  .nx-hero-anim {
    opacity: 0;
    animation: nx-fade-up 750ms cubic-bezier(0.16, 1, 0.3, 1) forwards;
  }

  @media (prefers-reduced-motion: reduce) {
    .nx-hero-anim {
      opacity: 1;
      animation: none;
    }
  }
</style>
