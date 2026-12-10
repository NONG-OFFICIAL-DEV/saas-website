<template>
  <section class="nx-section nx-resources-cta">
    <div class="nx-container nx-resources-cta__inner nx-reveal">
      <h2 class="nx-resources-cta__title">
        {{ t('resources.cta.title_main') }} <span class="nx-resources-cta__accent">{{ t('resources.cta.title_accent') }}</span>
      </h2>
      <a :href="localePath('/contact')" class="nx-btn nx-btn--primary">{{ t('resources.cta.button') }} <NxArrowIcon /></a>
    </div>
  </section>
</template>

<script setup lang="ts">
  const { t } = useI18n()
  const localePath = useLocalePath()
</script>

<style scoped>
  .nx-resources-cta__inner {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    justify-content: space-between;
    gap: 32px;
  }

  .nx-resources-cta__title {
    font-size: clamp(2.125rem, 5vw, 4rem);
    line-height: 1;
    margin: 0;
    max-width: 16ch;
  }
  .nx-resources-cta__accent {
    color: var(--nx-orange);
  }
</style>
