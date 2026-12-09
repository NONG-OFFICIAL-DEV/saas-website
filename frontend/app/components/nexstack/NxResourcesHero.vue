<template>
  <section class="nx-resources-hero">
    <div class="nx-container nx-resources-hero__grid">
      <div class="nx-resources-hero__main">
        <p class="nx-mono nx-mono--accent nx-hero-anim" style="animation-delay: 0ms">{{ t('resources.hero.eyebrow') }}</p>
        <h1 class="nx-resources-hero__title nx-hero-anim" style="animation-delay: 120ms">
          {{ t('resources.hero.title_main') }}
          <span class="nx-resources-hero__accent">{{ t('resources.hero.title_accent') }}</span>
        </h1>
      </div>
      <p class="nx-resources-hero__lead nx-hero-anim" style="animation-delay: 240ms">
        {{ t('resources.hero.lead') }}
      </p>
    </div>
  </section>
</template>

<script setup lang="ts">
  const { t } = useI18n()
</script>

<style scoped>
  .nx-resources-hero {
    padding: 56px 0 72px;
  }

  .nx-resources-hero__grid {
    display: grid;
    grid-template-columns: 1.6fr 380px;
    gap: 48px;
    align-items: end;
  }

  .nx-resources-hero__title {
    font-size: clamp(2.875rem, 8vw, 7.75rem);
    line-height: 0.92;
    margin: 20px 0 0;
  }
  .nx-resources-hero__accent {
    color: var(--nx-orange);
  }

  .nx-resources-hero__lead {
    max-width: 380px;
    margin: 0;
  }

  .nx-hero-anim {
    opacity: 0;
    animation: nx-fade-up 750ms cubic-bezier(0.16, 1, 0.3, 1) forwards;
  }

  @media (max-width: 860px) {
    .nx-resources-hero__grid {
      grid-template-columns: 1fr;
      align-items: start;
      gap: 24px;
    }
    .nx-resources-hero__lead {
      max-width: none;
    }
  }

  @media (prefers-reduced-motion: reduce) {
    .nx-hero-anim {
      opacity: 1;
      animation: none;
    }
  }
</style>
