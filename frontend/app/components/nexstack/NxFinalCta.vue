<template>
  <section class="nx-section nx-final-cta">
    <div class="nx-container nx-final-cta__inner">
      <div class="nx-final-cta__copy">
        <h2 class="nx-final-cta__title nx-reveal">
          Your next business upgrade
          <span class="nx-final-cta__accent">starts here.</span>
        </h2>
        <p class="nx-final-cta__lead nx-reveal">
          Discover digital products designed to make everyday business operations easier.
        </p>
        <a href="/products" class="nx-btn nx-btn--primary nx-reveal">
        Explore Nexstack Products
        <NxArrowIcon />
      </a>
      </div>

      <div class="nx-final-cta__orbit" aria-hidden="true">
        <span class="nx-final-cta__orbit-dot nx-orbit-dot" />
      </div>
    </div>
  </section>
</template>

<script setup lang="ts"></script>

<style scoped>
  .nx-final-cta__inner {
    display: grid;
    grid-template-columns: 1.2fr 0.8fr;
    align-items: center;
    gap: 48px;
  }

  .nx-final-cta__orbit {
    position: relative;
    width: 160px;
    height: 160px;
    margin-inline: auto;
    border: 1px solid var(--nx-line);
    border-radius: 50%;
  }
  .nx-final-cta__orbit-dot {
    position: absolute;
    top: 50%;
    left: 50%;
    width: 12px;
    height: 12px;
    margin: -6px;
    border-radius: 50%;
    background: var(--nx-orange);
  }

  .nx-final-cta__title {
    font-size: clamp(2.25rem, 6.5vw, 6.5rem);
    line-height: 1;
    margin: 0 0 20px;
  }
  .nx-final-cta__accent {
    color: var(--nx-orange);
  }

  .nx-final-cta__lead {
    font-size: 19px;
    margin: 0 0 32px;
    max-width: 44ch;
  }

  @media (max-width: 860px) {
    .nx-final-cta__inner {
      grid-template-columns: 1fr;
      text-align: center;
    }
    .nx-final-cta__lead {
      margin-inline: auto;
    }
    .nx-final-cta__orbit {
      order: -1;
      margin-bottom: 24px;
    }
  }
</style>
