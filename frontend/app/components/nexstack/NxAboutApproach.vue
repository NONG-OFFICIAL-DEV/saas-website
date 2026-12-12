<template>
  <section class="nx-section nx-about-approach">
    <div class="nx-container">
      <span class="nx-mono nx-mono--accent nx-reveal">{{ about.approach_tag }}</span>
      <h2 class="nx-about-approach__title nx-reveal">{{ about.approach_title }}</h2>
      <NxTimeline class="nx-about-approach__timeline nx-reveal" :steps="steps" />
    </div>
  </section>
</template>

<script setup lang="ts">
  // Own useAsyncData key — see the comment in NxAboutCta.vue for why this
  // can't share a key with the other About components also calling
  // fetchAbout().
  const siteContent = useSiteContentStore()
  await useAsyncData('about-approach-content', () => siteContent.fetchAbout())
  const about = computed(() => siteContent.about)

  // Step numbers (01/02/03) stay in code — they're just sequential
  // position labels, not real content.
  const steps = computed(() =>
    (about.value.approach_steps ?? []).map((step, index) => ({
      number: String(index + 1).padStart(2, '0'),
      title: step.title,
      description: step.description
    }))
  )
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
