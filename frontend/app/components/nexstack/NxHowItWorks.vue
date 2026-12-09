<template>
  <section class="nx-section nx-how">
    <div class="nx-container">
      <div class="nx-how__head nx-reveal">
        <span class="nx-mono nx-mono--accent">{{ t('home.how_it_works.eyebrow') }}</span>
        <h2 class="nx-how__title">{{ t('home.how_it_works.title') }}</h2>
      </div>

      <NxTimeline class="nx-reveal" :steps="steps" />
    </div>
  </section>
</template>

<script setup lang="ts">
  const { t } = useI18n()

  const steps = [
    {
      number: '01',
      title: t('home.how_it_works.step1_title'),
      description: t('home.how_it_works.step1_description')
    },
    {
      number: '02',
      title: t('home.how_it_works.step2_title'),
      description: t('home.how_it_works.step2_description')
    },
    {
      number: '03',
      title: t('home.how_it_works.step3_title'),
      description: t('home.how_it_works.step3_description')
    }
  ]
</script>

<style scoped>
  .nx-how__head {
    margin-bottom: 56px;
  }
  .nx-how__title {
    font-size: clamp(1.75rem, 4vw, 2.75rem);
    margin: 10px 0 0;
  }
</style>
