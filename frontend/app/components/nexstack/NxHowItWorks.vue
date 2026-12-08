<template>
  <section class="nx-section nx-how">
    <div class="nx-container">
      <div class="nx-how__head nx-reveal">
        <span class="nx-mono nx-mono--accent">How it works</span>
        <h2 class="nx-how__title">Three steps. No friction.</h2>
      </div>

      <NxTimeline class="nx-reveal" :steps="steps" />
    </div>
  </section>
</template>

<script setup lang="ts">
  const steps = [
    {
      number: '01',
      title: 'Discover',
      description: 'Find the right digital solution for your business.'
    },
    {
      number: '02',
      title: 'Get started',
      description: 'Set up your workspace and configure your products.'
    },
    {
      number: '03',
      title: 'Grow',
      description: 'Manage your operations and improve your business.'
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
