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

      <div class="nx-final-cta__orbit nx-reveal" aria-hidden="true">
        <span class="nx-final-cta__orbit-trail" />
        <span class="nx-final-cta__orbit-dot" />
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
  /* A second, larger, fainter ring behind the main one — pure depth, no
     motion of its own, so the orbiting dot has something to read against. */
  .nx-final-cta__orbit::before {
    content: '';
    position: absolute;
    inset: -28px;
    border: 1px solid var(--nx-line);
    border-radius: 50%;
    opacity: 0.45;
  }

  .nx-final-cta__orbit-dot,
  .nx-final-cta__orbit-trail {
    position: absolute;
    top: 50%;
    left: 50%;
    border-radius: 50%;
    background: var(--nx-orange);
    animation: nx-orbit-spin-pulse 9s linear infinite;
  }
  .nx-final-cta__orbit-dot {
    width: 12px;
    height: 12px;
    margin: -6px;
  }
  .nx-final-cta__orbit-trail {
    width: 8px;
    height: 8px;
    margin: -4px;
    opacity: 0.35;
    /* A fixed delay on an infinite loop is just a permanent phase offset —
       this is what makes it trail slightly behind the main dot instead of
       sitting on top of it. */
    animation-delay: 0.45s;
  }

  /* Rotation and pulse must live in ONE keyframe, not two separate
     animations both targeting `transform` — a second animation wouldn't
     compose with the first, it would just replace it frame-by-frame,
     cancelling the orbit motion out entirely. Pulses once per revolution. */
  @keyframes nx-orbit-spin-pulse {
    0% {
      transform: rotate(0deg) translateX(80px) rotate(0deg) scale(1);
    }
    50% {
      transform: rotate(180deg) translateX(80px) rotate(-180deg) scale(1.35);
    }
    100% {
      transform: rotate(360deg) translateX(80px) rotate(-360deg) scale(1);
    }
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
