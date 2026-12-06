<template>
  <section class="nx-section nx-about-approach">
    <div class="nx-container">
      <span class="nx-mono nx-reveal">My approach</span>
      <NxTimeline class="nx-about-approach__timeline nx-reveal" :steps="steps" />
    </div>
  </section>
</template>

<script setup lang="ts">
  const steps = [
    {
      number: '01',
      title: 'Understand',
      description: 'Learning your goals, your users, and what success looks like.'
    },
    {
      number: '02',
      title: 'Build',
      description: 'Designing and developing with care, step by step.'
    },
    {
      number: '03',
      title: 'Deliver',
      description: 'Launching a polished product you can rely on.'
    }
  ]
</script>

<style scoped>
  .nx-about-approach__timeline {
    margin-top: 32px;
  }
</style>
