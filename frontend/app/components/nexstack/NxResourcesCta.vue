<template>
  <section class="nx-section nx-resources-cta">
    <div class="nx-container nx-resources-cta__inner nx-reveal">
      <h2 class="nx-resources-cta__title">
        Rather talk it through? <span class="nx-resources-cta__accent">Let's chat.</span>
      </h2>
      <a href="/contact" class="nx-btn nx-btn--primary">Start a conversation <NxArrowIcon /></a>
    </div>
  </section>
</template>

<script setup lang="ts"></script>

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
