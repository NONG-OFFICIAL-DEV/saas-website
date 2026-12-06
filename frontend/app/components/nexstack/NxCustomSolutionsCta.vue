<template>
  <section class="nx-section nx-custom-cta">
    <div class="nx-container nx-custom-cta__inner nx-reveal">
      <span class="nx-mono">Custom solutions</span>
      <h2 class="nx-custom-cta__title">
        Need something beyond <span class="nx-custom-cta__accent">ready-made</span> software?
      </h2>
      <p class="nx-custom-cta__lead">
        We also design and develop custom digital solutions tailored to your business.
      </p>
      <a href="/solutions" class="nx-btn nx-btn--primary">Explore our solutions <NxArrowIcon /></a>
    </div>
  </section>
</template>

<script setup lang="ts"></script>

<style scoped>
  .nx-custom-cta__inner {
    text-align: center;
    max-width: 760px;
  }

  .nx-custom-cta__title {
    font-size: clamp(2rem, 7vw, 7rem);
    line-height: 1;
    margin: 14px 0 20px;
  }
  .nx-custom-cta__accent {
    color: var(--nx-orange);
  }

  .nx-custom-cta__lead {
    margin: 0 auto 28px;
    max-width: 44ch;
  }
</style>
