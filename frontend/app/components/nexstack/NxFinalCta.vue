<template>
  <section class="nx-section nx-final-cta">
    <div class="nx-container nx-final-cta__inner">
      <div class="nx-final-cta__copy">
        <h2 class="nx-final-cta__title">
          <span class="nx-mask-line nx-mask-line--scroll">
            <span class="nx-mask-line__inner">Your next business upgrade</span>
          </span>
          <span class="nx-mask-line nx-mask-line--scroll nx-mask-line--delay">
            <span class="nx-mask-line__inner">
              <span class="nx-final-cta__accent nx-underline-draw nx-underline-draw--scroll">starts here.</span>
            </span>
          </span>
        </h2>
        <p class="nx-final-cta__lead nx-reveal">
          Discover digital products designed to make everyday business operations easier.
        </p>
        <div class="nx-final-cta__cta-wrap">
          <a href="/products" class="nx-btn nx-btn--primary nx-final-cta__btn nx-reveal">
            Explore Nexstack Products
            <NxArrowIcon />
          </a>
        </div>
      </div>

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

    <div class="nx-container">
      <div class="nx-final-cta__marquee-wrap nx-reveal">
        <div class="nx-final-cta__marquee" aria-hidden="true">
          <div class="nx-final-cta__marquee-track">
            <span v-for="n in 4" :key="`solid-${n}`" class="nx-final-cta__marquee-set">
              <span>Smart Store</span><span class="nx-final-cta__marquee-dot">·</span>
              <span>Menu</span><span class="nx-final-cta__marquee-dot">·</span>
              <span>Photo Studio</span><span class="nx-final-cta__marquee-dot">·</span>
              <span class="nx-final-cta__accent">More coming</span><span class="nx-final-cta__marquee-dot">·</span>
            </span>
          </div>
        </div>
        <div class="nx-final-cta__marquee nx-final-cta__marquee--outline" aria-hidden="true">
          <div class="nx-final-cta__marquee-track nx-final-cta__marquee-track--reverse">
            <span v-for="n in 4" :key="`outline-${n}`" class="nx-final-cta__marquee-set">
              <span>Smart Store</span><span class="nx-final-cta__marquee-dot">·</span>
              <span>Menu</span><span class="nx-final-cta__marquee-dot">·</span>
              <span>Photo Studio</span><span class="nx-final-cta__marquee-dot">·</span>
              <span class="nx-final-cta__accent">More coming</span><span class="nx-final-cta__marquee-dot">·</span>
            </span>
          </div>
        </div>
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

  /* ── Button ────────────────────────────────────────────────────────── */
  .nx-final-cta__cta-wrap {
    position: relative;
    display: inline-block;
  }
  /* Subtle, very slow ring pulsing behind the button — stays under 0.3
     opacity so it reads as ambient, not a notification badge. */
  .nx-final-cta__cta-wrap::before {
    content: '';
    position: absolute;
    inset: -7px;
    border-radius: 11px;
    border: 1.5px solid var(--nx-orange);
    opacity: 0;
    pointer-events: none;
    animation: nx-cta-btn-pulse 4s ease-in-out infinite;
  }
  @keyframes nx-cta-btn-pulse {
    0%,
    100% {
      opacity: 0;
      transform: scale(1);
    }
    50% {
      opacity: 0.26;
      transform: scale(1.035);
    }
  }

  .nx-final-cta__btn {
    position: relative;
    overflow: hidden;
    isolation: isolate;
  }
  .nx-final-cta__btn::before {
    content: '';
    position: absolute;
    inset: 0;
    background: var(--nx-ink);
    transform: translateX(-100%);
    transition: transform 350ms ease;
    z-index: -1;
  }
  .nx-final-cta__btn:hover::before {
    transform: translateX(0);
  }
  .nx-final-cta__btn:hover {
    color: var(--nx-cream);
  }
  .nx-final-cta__btn:hover :deep(.nx-arrow-icon) {
    transform: translateX(8px);
  }

  /* ── Orbit graphic ─────────────────────────────────────────────────── */
  .nx-final-cta__orbit {
    position: relative;
    width: 160px;
    height: 160px;
    margin-inline: auto;
  }

  .nx-final-cta__ring {
    position: absolute;
    inset: 0;
    border: 1px solid var(--nx-line);
    border-radius: 50%;
  }
  .nx-final-cta__ring--inner {
    inset: 28px;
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
    width: 7px;
    height: 7px;
    margin: -3.5px;
    border-radius: 50%;
    background: var(--nx-orange);
  }
  .nx-final-cta__ring-dot--inner {
    width: 5px;
    height: 5px;
    margin: -2.5px;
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
    width: 34px;
    height: 34px;
    margin: -17px;
    display: flex;
    align-items: center;
    justify-content: center;
    border-radius: 50%;
    border: 1.5px solid var(--nx-line);
    background: var(--nx-surface);
    color: var(--nx-ink);
    transform: translateY(-80px);
    animation: nx-cta-node-counter-1 30s linear infinite;
    transition: border-color 300ms ease;
  }
  .nx-final-cta__node :deep(svg) {
    width: 16px;
    height: 16px;
  }
  .nx-final-cta__node--2 {
    animation-name: nx-cta-node-counter-2;
  }
  .nx-final-cta__node--3 {
    animation-name: nx-cta-node-counter-3;
  }
  @keyframes nx-cta-node-counter-1 {
    from {
      transform: translateY(-80px) rotate(0deg);
    }
    to {
      transform: translateY(-80px) rotate(-360deg);
    }
  }
  @keyframes nx-cta-node-counter-2 {
    from {
      transform: translateY(-80px) rotate(-120deg);
    }
    to {
      transform: translateY(-80px) rotate(-480deg);
    }
  }
  @keyframes nx-cta-node-counter-3 {
    from {
      transform: translateY(-80px) rotate(-240deg);
    }
    to {
      transform: translateY(-80px) rotate(-600deg);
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
    width: 40px;
    height: 40px;
    margin: -20px;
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
    width: 30px;
    height: 30px;
    margin: -15px;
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
    gap: 2px;
    width: 12px;
  }
  .nx-final-cta__center-mark span {
    height: 2px;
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

  /* ── Marquee ───────────────────────────────────────────────────────── */
  .nx-final-cta__marquee-wrap {
    margin-top: 80px;
    padding: 20px 0;
    border-top: 1px solid var(--nx-line);
    border-bottom: 1px solid var(--nx-line);
    display: flex;
    flex-direction: column;
    gap: 6px;
  }

  .nx-final-cta__marquee {
    overflow: hidden;
    -webkit-mask-image: linear-gradient(
      to right,
      transparent,
      black 8%,
      black 92%,
      transparent
    );
    mask-image: linear-gradient(to right, transparent, black 8%, black 92%, transparent);
  }
  .nx-final-cta__marquee:hover .nx-final-cta__marquee-track {
    animation-play-state: paused;
  }

  .nx-final-cta__marquee-track {
    display: inline-flex;
    width: max-content;
    animation: nx-cta-marquee-ltr 40s linear infinite;
  }
  .nx-final-cta__marquee-track--reverse {
    animation-name: nx-cta-marquee-rtl;
    animation-duration: 50s;
  }
  @keyframes nx-cta-marquee-ltr {
    from {
      transform: translateX(0);
    }
    to {
      transform: translateX(-50%);
    }
  }
  @keyframes nx-cta-marquee-rtl {
    from {
      transform: translateX(-50%);
    }
    to {
      transform: translateX(0);
    }
  }

  .nx-final-cta__marquee-set {
    display: inline-flex;
    align-items: baseline;
    flex-shrink: 0;
    font-family: var(--nx-font-heading);
    font-weight: 800;
    font-size: clamp(40px, 6vw, 88px);
    line-height: 1.1;
    letter-spacing: -0.03em;
    color: var(--nx-ink);
    white-space: nowrap;
  }
  .nx-final-cta__marquee-dot {
    margin: 0 20px;
    color: var(--nx-mute);
    opacity: 0.5;
  }

  .nx-final-cta__marquee--outline .nx-final-cta__marquee-set {
    color: transparent;
    -webkit-text-stroke: 1px var(--nx-ink);
  }
  .nx-final-cta__marquee--outline .nx-final-cta__accent {
    color: transparent;
    -webkit-text-stroke: 1px var(--nx-orange);
  }

  @media (max-width: 900px) {
    .nx-final-cta__inner {
      grid-template-columns: 1fr;
      text-align: center;
    }
    .nx-final-cta__lead {
      margin-inline: auto;
    }
    .nx-final-cta__cta-wrap {
      display: inline-block;
    }
    .nx-final-cta__orbit {
      order: -1;
      margin-bottom: 24px;
      transform: scale(0.8);
    }
    .nx-final-cta__marquee-set {
      font-size: clamp(30px, 4.6vw, 64px);
    }
  }

  @media (prefers-reduced-motion: reduce) {
    .nx-page .nx-final-cta__cta-wrap::before,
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
    .nx-page .nx-final-cta__node,
    .nx-page .nx-final-cta__ring-dot {
      transform: translateY(-80px) !important;
    }
    .nx-page .nx-final-cta__marquee-track,
    .nx-page .nx-final-cta__marquee-track--reverse {
      transform: translateX(0) !important;
    }
  }
</style>
