<template>
  <section class="nx-section nx-about-cta">
    <div class="nx-container nx-about-cta__inner nx-reveal">
      <h2 class="nx-about-cta__title">
        Have an idea? <span class="nx-about-cta__accent">Let's build it.</span>
      </h2>
      <p class="nx-about-cta__lead">
        Tell me a little about your project and I'll get back to you.
      </p>
      <a href="/contact" class="nx-btn nx-btn--primary">Get in touch <NxArrowIcon /></a>
    </div>
  </section>
</template>

<script setup lang="ts"></script>

<style scoped>
  .nx-about-cta__inner {
    text-align: center;
    max-width: 640px;
  }

  .nx-about-cta__title {
    font-size: clamp(2rem, 5vw, 3.5rem);
    line-height: 1.05;
    margin: 0 0 18px;
  }
  .nx-about-cta__accent {
    color: var(--nx-orange);
  }

  .nx-about-cta__lead {
    margin: 0 auto 28px;
    max-width: 44ch;
  }
</style>
