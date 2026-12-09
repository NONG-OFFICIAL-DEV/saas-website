<template>
  <section class="nx-section nx-process-section">
    <div class="nx-container">
      <div class="nx-process-section__head nx-reveal">
        <span class="nx-mono nx-mono--accent">{{ t('solutions.process.eyebrow') }}</span>
        <h2 class="nx-process-section__title">
          <span>{{ t('solutions.process.title_line1') }}</span>
          <span>{{ t('solutions.process.title_line2') }}</span>
        </h2>
      </div>

      <NxProcessTabs class="nx-reveal" />
    </div>
  </section>
</template>

<script setup lang="ts">
  const { t } = useI18n()
</script>

<style scoped>
  .nx-process-section__head {
    margin-bottom: 48px;
  }
  .nx-process-section__title {
    font-size: clamp(1.75rem, 4vw, 2.75rem);
    line-height: 1.1;
    margin: 10px 0 0;
  }
  .nx-process-section__title span {
    display: block;
  }
</style>
