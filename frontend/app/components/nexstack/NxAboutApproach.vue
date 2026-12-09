<template>
  <section class="nx-section nx-about-approach">
    <div class="nx-container">
      <span class="nx-mono nx-mono--accent nx-reveal">{{ t('about.approach.eyebrow') }}</span>
      <h2 class="nx-about-approach__title nx-reveal">{{ t('about.approach.title') }}</h2>
      <NxTimeline class="nx-about-approach__timeline nx-reveal" :steps="steps" />
    </div>
  </section>
</template>

<script setup lang="ts">
  const { t } = useI18n()

  const steps = [
    {
      number: '01',
      title: t('about.approach.step1_title'),
      description: t('about.approach.step1_description')
    },
    {
      number: '02',
      title: t('about.approach.step2_title'),
      description: t('about.approach.step2_description')
    },
    {
      number: '03',
      title: t('about.approach.step3_title'),
      description: t('about.approach.step3_description')
    }
  ]
</script>

<style scoped>
  .nx-about-approach.nx-section {
    padding: 108px 0;
  }
  .nx-about-approach__title {
    font-size: clamp(2.375rem, 5.6vw, 5rem);
    line-height: 0.94;
    margin: 10px 0 0;
  }
  .nx-about-approach__timeline {
    margin-top: 56px;
  }
</style>
