<template>
  <section class="nx-about-hero">
    <div class="nx-container nx-about-hero__inner">
      <h1 class="nx-about-hero__title nx-hero-anim" style="animation-delay: 0ms">
        A developer who turns ideas into
        <span class="nx-about-hero__accent">digital experiences.</span>
      </h1>
      <p class="nx-about-hero__lead nx-hero-anim" style="animation-delay: 150ms">
        Nexstack is an independent freelance brand focused on building modern websites,
        applications, and digital solutions that help businesses grow.
      </p>
    </div>
  </section>
</template>

<script setup lang="ts"></script>

<style scoped>
  .nx-about-hero {
    padding: 96px 0 72px;
  }

  .nx-about-hero__inner {
    max-width: 760px;
  }

  .nx-about-hero__title {
    font-size: clamp(2.5rem, 6vw, 4.5rem);
    line-height: 0.98;
    margin: 0 0 24px;
  }
  .nx-about-hero__accent {
    color: var(--nx-orange);
  }

  .nx-about-hero__lead {
    font-size: 19px;
    max-width: 52ch;
  }

  .nx-hero-anim {
    opacity: 0;
    animation: nx-fade-up 750ms cubic-bezier(0.16, 1, 0.3, 1) forwards;
  }

  @media (prefers-reduced-motion: reduce) {
    .nx-hero-anim {
      opacity: 1;
      animation: none;
    }
  }
</style>
