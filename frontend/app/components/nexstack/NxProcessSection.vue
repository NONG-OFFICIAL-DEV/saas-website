<template>
  <section class="nx-section nx-process-section">
    <div class="nx-container">
      <div class="nx-process-section__head nx-reveal">
        <span class="nx-mono nx-mono--accent">Development process</span>
        <h2 class="nx-process-section__title">
          <span>Discover. Design.</span>
          <span>Develop. Deploy.</span>
        </h2>
      </div>

      <NxProcessTabs class="nx-reveal" />
    </div>
  </section>
</template>

<script setup lang="ts"></script>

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
