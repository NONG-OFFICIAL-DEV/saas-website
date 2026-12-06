<template>
  <section class="nx-section nx-custom-cta">
    <div class="nx-container nx-custom-cta__inner nx-reveal">
      <h2 class="nx-custom-cta__title">Need something beyond ready-made software?</h2>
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
    max-width: 640px;
  }

  .nx-custom-cta__title {
    font-size: clamp(1.75rem, 4.5vw, 3rem);
    margin: 0 0 18px;
  }

  .nx-custom-cta__lead {
    margin: 0 auto 28px;
    max-width: 44ch;
  }
</style>
