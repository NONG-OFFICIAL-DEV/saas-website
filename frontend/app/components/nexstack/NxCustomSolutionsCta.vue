<template>
  <section class="nx-section nx-custom-cta">
    <div class="nx-container nx-custom-cta__grid nx-reveal">
      <div class="nx-custom-cta__main">
        <span class="nx-mono nx-mono--accent">{{ t('products.cta.eyebrow') }}</span>
        <h2 class="nx-custom-cta__title">
          {{ t('products.cta.title_main') }}
          <span class="nx-custom-cta__accent">{{ t('products.cta.title_accent') }}</span>
          {{ t('products.cta.title_suffix') }}
        </h2>
      </div>

      <div class="nx-custom-cta__side">
        <p class="nx-custom-cta__lead">
          {{ t('products.cta.lead') }}
        </p>
        <a :href="localePath('/solutions')" class="nx-btn nx-btn--primary">{{ t('products.cta.button') }} <NxArrowIcon /></a>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
  const { t } = useI18n()
  const localePath = useLocalePath()
</script>

<style scoped>
  .nx-custom-cta__grid {
    display: grid;
    grid-template-columns: 1fr 0.8fr;
    align-items: center;
    gap: 48px;
  }

  .nx-custom-cta__main {
    max-width: 490px;
  }

  .nx-custom-cta__title {
    font-size: clamp(2rem, 6vw, 5.5rem);
    line-height: 1;
    margin: 14px 0 0;
  }
  .nx-custom-cta__accent {
    color: var(--nx-orange);
  }

  .nx-custom-cta__side {
    max-width: 340px;
  }
  .nx-custom-cta__lead {
    margin: 0 0 24px;
  }

  @media (max-width: 860px) {
    .nx-custom-cta__grid {
      grid-template-columns: 1fr;
      gap: 32px;
    }
    .nx-custom-cta__main,
    .nx-custom-cta__side {
      max-width: none;
    }
  }
</style>
