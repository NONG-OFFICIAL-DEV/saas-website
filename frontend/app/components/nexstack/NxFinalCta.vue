<template>
  <section class="nx-section nx-final-cta">
    <div class="nx-container nx-final-cta__inner">
      <div class="nx-final-cta__copy">
        <h2 class="nx-final-cta__title">
          <span class="nx-mask-line nx-mask-line--scroll">
            <span class="nx-mask-line__inner">{{ t('home.final_cta.title_line1') }}</span>
          </span>
          <span class="nx-mask-line nx-mask-line--scroll nx-mask-line--delay">
            <span class="nx-mask-line__inner">
              <span class="nx-final-cta__accent">{{ t('home.final_cta.title_line2') }}</span>
            </span>
          </span>
        </h2>
        <p class="nx-final-cta__lead nx-reveal">
          {{ t('home.final_cta.lead') }}
        </p>
        <a :href="localePath('/products')" class="nx-btn nx-btn--primary nx-reveal">
          {{ t('home.final_cta.cta') }}
          <NxArrowIcon />
        </a>
      </div>

      <div class="nx-final-cta__orbit-scale">
        <div class="nx-final-cta__orbit nx-reveal" aria-hidden="true">
          <span class="nx-final-cta__ring nx-final-cta__ring--outer">
            <span class="nx-final-cta__ring-spin nx-final-cta__ring-spin--outer">
              <span class="nx-final-cta__ring-dot" />
            </span>
          </span>
          <span class="nx-final-cta__ring nx-final-cta__ring--inner">
            <span class="nx-final-cta__ring-spin nx-final-cta__ring-spin--inner">
              <span class="nx-final-cta__ring-dot nx-final-cta__ring-dot--inner" />
            </span>
          </span>

          <span class="nx-final-cta__node-orbit nx-final-cta__node-orbit--1">
            <span class="nx-final-cta__node nx-final-cta__node--1">
              <NxProductIcon id="smart-store" />
            </span>
          </span>
          <span class="nx-final-cta__node-orbit nx-final-cta__node-orbit--2">
            <span class="nx-final-cta__node nx-final-cta__node--2">
              <NxProductIcon id="menu" />
            </span>
          </span>
          <span class="nx-final-cta__node-orbit nx-final-cta__node-orbit--3">
            <span class="nx-final-cta__node nx-final-cta__node--3">
              <NxProductIcon id="photo-studio" />
            </span>
          </span>

          <span class="nx-final-cta__pulse nx-final-cta__pulse--1" />
          <span class="nx-final-cta__pulse nx-final-cta__pulse--2" />

          <span class="nx-final-cta__center">
            <span class="nx-final-cta__center-mark">
              <span />
              <span />
              <span class="is-accent" />
            </span>
          </span>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
  const { t } = useI18n()
  const localePath = useLocalePath()
</script>

<style scoped>
  .nx-final-cta__inner {
    display: grid;
    grid-template-columns: 1.2fr 0.8fr;
    align-items: center;
    gap: 48px;
  }

  /* ── Headline ──────────────────────────────────────────────────────── */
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

  /* ── Orbit graphic ─────────────────────────────────────────────────── */
  .nx-final-cta__orbit {
    position: relative;
    width: 280px;
    height: 280px;
    margin-inline: auto;
  }

  .nx-final-cta__ring {
    position: absolute;
    inset: 0;
    border: 1px solid var(--nx-line);
    border-radius: 50%;
  }
  .nx-final-cta__ring--inner {
    inset: 45px;
  }

  .nx-final-cta__ring-spin {
    position: absolute;
    inset: 0;
    animation: nx-cta-ring-spin-out 30s linear infinite;
  }
  .nx-final-cta__ring-spin--inner {
    animation-name: nx-cta-ring-spin-in;
    animation-duration: 40s;
  }
  @keyframes nx-cta-ring-spin-out {
    to {
      transform: rotate(360deg);
    }
  }
  @keyframes nx-cta-ring-spin-in {
    to {
      transform: rotate(-360deg);
    }
  }

  .nx-final-cta__ring-dot {
    position: absolute;
    top: 0;
    left: 50%;
    width: 10px;
    height: 10px;
    margin: -5px;
    border-radius: 50%;
    background: var(--nx-orange);
  }
  .nx-final-cta__ring-dot--inner {
    width: 7px;
    height: 7px;
    margin: -3.5px;
    opacity: 0.7;
  }

  /* Each node orbits the ring at a fixed 120°-apart starting angle, while
     counter-rotating by the exact inverse so its icon stays upright — the
     two rotations cancel at every instant, not just at the loop seam. */
  .nx-final-cta__node-orbit {
    position: absolute;
    inset: 0;
    animation: nx-cta-node-orbit-1 30s linear infinite;
  }
  .nx-final-cta__node-orbit--2 {
    animation-name: nx-cta-node-orbit-2;
  }
  .nx-final-cta__node-orbit--3 {
    animation-name: nx-cta-node-orbit-3;
  }
  @keyframes nx-cta-node-orbit-1 {
    from {
      transform: rotate(0deg);
    }
    to {
      transform: rotate(360deg);
    }
  }
  @keyframes nx-cta-node-orbit-2 {
    from {
      transform: rotate(120deg);
    }
    to {
      transform: rotate(480deg);
    }
  }
  @keyframes nx-cta-node-orbit-3 {
    from {
      transform: rotate(240deg);
    }
    to {
      transform: rotate(600deg);
    }
  }

  .nx-final-cta__node {
    position: absolute;
    top: 50%;
    left: 50%;
    width: 52px;
    height: 52px;
    margin: -26px;
    display: flex;
    align-items: center;
    justify-content: center;
    border-radius: 16px;
    border: 1.5px solid var(--nx-line);
    background: var(--nx-surface);
    color: var(--nx-ink);
    transform: translateY(-140px);
    animation: nx-cta-node-counter-1 30s linear infinite;
    transition: border-color 300ms ease;
  }
  .nx-final-cta__node :deep(svg) {
    width: 22px;
    height: 22px;
  }
  .nx-final-cta__node--2 {
    animation-name: nx-cta-node-counter-2;
  }
  .nx-final-cta__node--3 {
    animation-name: nx-cta-node-counter-3;
  }
  @keyframes nx-cta-node-counter-1 {
    from {
      transform: translateY(-140px) rotate(0deg);
    }
    to {
      transform: translateY(-140px) rotate(-360deg);
    }
  }
  @keyframes nx-cta-node-counter-2 {
    from {
      transform: translateY(-140px) rotate(-120deg);
    }
    to {
      transform: translateY(-140px) rotate(-480deg);
    }
  }
  @keyframes nx-cta-node-counter-3 {
    from {
      transform: translateY(-140px) rotate(-240deg);
    }
    to {
      transform: translateY(-140px) rotate(-600deg);
    }
  }

  .nx-final-cta__orbit:hover .nx-final-cta__node {
    border-color: var(--nx-orange);
  }
  .nx-final-cta__orbit:hover .nx-final-cta__ring-spin--outer,
  .nx-final-cta__orbit:hover .nx-final-cta__node-orbit {
    animation-duration: 36s;
  }
  .nx-final-cta__orbit:hover .nx-final-cta__node {
    animation-duration: 36s;
  }
  .nx-final-cta__orbit:hover .nx-final-cta__ring-spin--inner {
    animation-duration: 46s;
  }

  /* Two thin rings expanding and fading from the centre, offset so they
     pulse in turn rather than together. */
  .nx-final-cta__pulse {
    position: absolute;
    top: 50%;
    left: 50%;
    width: 64px;
    height: 64px;
    margin: -32px;
    border-radius: 50%;
    border: 1px solid var(--nx-orange);
    opacity: 0;
    animation: nx-cta-centre-pulse 3.6s ease-out infinite;
  }
  .nx-final-cta__pulse--2 {
    animation-delay: 1.8s;
  }
  @keyframes nx-cta-centre-pulse {
    0% {
      transform: scale(0.6);
      opacity: 0.5;
    }
    70%,
    100% {
      transform: scale(1.6);
      opacity: 0;
    }
  }

  .nx-final-cta__center {
    position: absolute;
    top: 50%;
    left: 50%;
    width: 56px;
    height: 56px;
    margin: -28px;
    border-radius: 50%;
    background: var(--nx-cream);
    border: 1px solid var(--nx-line);
    display: flex;
    align-items: center;
    justify-content: center;
  }
  .nx-final-cta__center-mark {
    display: inline-flex;
    flex-direction: column;
    gap: 3px;
    width: 22px;
  }
  .nx-final-cta__center-mark span {
    height: 3px;
    border-radius: 999px;
    background: var(--nx-ink);
  }
  .nx-final-cta__center-mark span:nth-child(2) {
    width: 70%;
  }
  .nx-final-cta__center-mark span.is-accent {
    width: 100%;
    background: var(--nx-orange);
  }

  @media (max-width: 900px) {
    .nx-final-cta__inner {
      grid-template-columns: 1fr;
      text-align: center;
    }
    .nx-final-cta__lead {
      margin-inline: auto;
    }
    .nx-final-cta__orbit-scale {
      order: -1;
      margin-bottom: 24px;
      transform: scale(0.8);
    }
  }

  @media (prefers-reduced-motion: reduce) {
    .nx-page .nx-final-cta__pulse {
      display: none !important;
    }
    .nx-page .nx-final-cta__ring-spin--outer,
    .nx-page .nx-final-cta__node-orbit--1 {
      transform: rotate(0deg) !important;
    }
    .nx-page .nx-final-cta__node-orbit--2 {
      transform: rotate(120deg) !important;
    }
    .nx-page .nx-final-cta__node-orbit--3 {
      transform: rotate(240deg) !important;
    }
    .nx-page .nx-final-cta__ring-spin--inner {
      transform: rotate(0deg) !important;
    }
    .nx-page .nx-final-cta__node {
      transform: translateY(-140px) !important;
    }
  }
</style>
