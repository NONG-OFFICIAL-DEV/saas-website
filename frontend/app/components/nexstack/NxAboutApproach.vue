<template>
  <section class="nx-section nx-about-approach">
    <div class="nx-container">
      <span class="nx-mono nx-mono--accent nx-reveal">My approach</span>
      <h2 class="nx-about-approach__title nx-reveal">Understand. Build. Deliver.</h2>
      <NxTimeline class="nx-about-approach__timeline nx-reveal" :steps="steps" />
    </div>
  </section>
</template>

<script setup lang="ts">
  const steps = [
    {
      number: '01',
      title: 'Understand',
      description:
        'We talk first. I learn your goals, your customers and what success looks like, then agree a simple plan.'
    },
    {
      number: '02',
      title: 'Build',
      description:
        'I design and develop in small steps and show you real progress along the way, so there are no surprises.'
    },
    {
      number: '03',
      title: 'Deliver',
      description:
        'I launch it, make sure it works, and walk you through everything so you can use it with confidence.'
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
