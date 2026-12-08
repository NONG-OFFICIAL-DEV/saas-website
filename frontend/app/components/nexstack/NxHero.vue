<template>
  <section class="nx-hero">
    <div class="nx-container nx-hero__grid">
      <div class="nx-hero__left">
        <p class="nx-mono nx-mono--accent nx-hero__eyebrow nx-hero-anim" style="animation-delay: 0ms">
          DIGITAL PRODUCTS · BUSINESS SOLUTIONS
        </p>
        <h1 class="nx-hero__title">
          <span class="nx-hero__line nx-hero-anim" style="animation-delay: 120ms"
            >Build <span class="nx-hero__accent">smarter.</span></span
          >
          <span class="nx-hero__line nx-hero-anim" style="animation-delay: 240ms"
            >Run <span class="nx-hero__accent">better.</span></span
          >
        </h1>
        <p class="nx-hero__lead nx-hero-anim" style="animation-delay: 360ms">
          Everything your business needs to operate, grow, and work smarter, powered by
          thoughtfully designed digital products.
        </p>
        <div class="nx-hero__actions nx-hero-anim" style="animation-delay: 480ms">
          <a href="#products" class="nx-btn nx-btn--primary">Explore our products <NxArrowIcon /></a>
          <a href="/about" class="nx-btn nx-btn--outline">About Nexstack</a>
        </div>
      </div>

      <div class="nx-hero__visual" aria-hidden="true">
        <div class="nx-hero__visual-grid" />
        <svg class="nx-hero__visual-path" viewBox="0 0 480 480" preserveAspectRatio="none">
          <path
            d="M70 70 C 180 70, 160 220, 300 230 S 360 400, 410 410"
            fill="none"
            stroke="var(--nx-orange)"
            stroke-width="1.5"
            stroke-dasharray="2 8"
            stroke-linecap="round"
          />
        </svg>

        <NxFloatingFragment delay="0s" class="nx-hero__card nx-hero__card--1">
          <div class="nx-hero__card-head">
            <p class="nx-mono nx-hero__card-label">Smart Store · Order 1042</p>
            <span class="nx-hero__chip nx-hero__chip--paid">Paid</span>
          </div>
          <p class="nx-hero__card-meta">2 items · Table 6</p>
          <p class="nx-hero__card-price">$18.50</p>
          <div class="nx-hero__progress"><span /></div>
        </NxFloatingFragment>

        <NxFloatingFragment delay="1.8s" class="nx-hero__card nx-hero__card--2">
          <p class="nx-mono nx-hero__card-label">Menu · Coffee</p>
          <div class="nx-hero__menu-row">
            <span class="nx-hero__menu-thumb" />
            <span class="nx-hero__menu-copy">
              <span class="nx-hero__menu-name">Flat white</span>
              <span class="nx-hero__menu-price">$3.50</span>
            </span>
            <span class="nx-hero__menu-add">+</span>
          </div>
        </NxFloatingFragment>

        <NxFloatingFragment delay="3.4s" class="nx-hero__card nx-hero__card--3">
          <div class="nx-hero__booking">
            <p class="nx-mono nx-hero__card-label">Photo Studio · Saturday</p>
            <p class="nx-hero__booking-title">Portrait session</p>
            <p class="nx-mono nx-hero__booking-meta">10:30 · Studio B</p>
          </div>
        </NxFloatingFragment>
      </div>
    </div>

    <div class="nx-container">
      <p class="nx-mono nx-hero__strip">
        Smart Store · Menu · Photo Studio · <span class="nx-hero__strip-accent">More coming</span>
      </p>
    </div>
  </section>
</template>

<script setup lang="ts"></script>

<style scoped>
  .nx-hero {
    padding: 56px 0 72px;
  }

  .nx-hero__grid {
    display: grid;
    grid-template-columns: 1.1fr 0.9fr;
    gap: 48px;
    align-items: center;
  }

  .nx-hero__eyebrow {
    color: var(--nx-orange);
    margin: 0 0 20px;
  }

  .nx-hero__title {
    font-size: clamp(3.5rem, 9.2vw, 9rem);
    line-height: 0.9;
    margin: 0 0 28px;
  }
  .nx-hero__line {
    display: block;
  }
  .nx-hero__accent {
    color: var(--nx-orange);
  }

  .nx-hero__lead {
    max-width: 46ch;
    padding-left: 4px;
    margin: 0 0 32px;
    font-size: 19px;
  }

  .nx-hero__actions {
    display: flex;
    flex-wrap: wrap;
    gap: 16px;
  }

  .nx-hero-anim {
    opacity: 0;
    animation: nx-fade-up 750ms cubic-bezier(0.16, 1, 0.3, 1) forwards;
  }

  /* ── Right visual ───────────────────────────────────────────────────── */
  .nx-hero__visual {
    position: relative;
    height: 480px;
  }
  .nx-hero__visual-grid {
    position: absolute;
    inset: 0;
    background-image:
      linear-gradient(to right, var(--nx-line) 1px, transparent 1px),
      linear-gradient(to bottom, var(--nx-line) 1px, transparent 1px);
    background-size: 160px 160px;
    border-radius: 16px;
  }
  .nx-hero__visual-path {
    position: absolute;
    inset: 0;
    width: 100%;
    height: 100%;
  }

  .nx-hero__card {
    position: absolute;
    width: 200px;
  }
  .nx-hero__card--1 {
    top: 6%;
    left: 2%;
    width: 240px;
  }
  .nx-hero__card--2 {
    top: 42%;
    right: 2%;
    width: 220px;
  }
  .nx-hero__card--3 {
    bottom: 6%;
    left: 20%;
    width: 220px;
  }

  .nx-hero__card-label {
    margin: 0 0 8px;
  }
  .nx-hero__card-head {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 8px;
    margin-bottom: 10px;
  }
  .nx-hero__card-head .nx-hero__card-label {
    margin: 0;
  }
  .nx-hero__chip {
    display: inline-block;
    flex-shrink: 0;
    font-size: 11px;
    font-weight: 700;
    padding: 2px 8px;
    border-radius: 999px;
  }
  .nx-hero__chip--paid {
    color: var(--nx-orange);
    border: 1px solid var(--nx-orange);
  }
  .nx-hero__card-meta {
    margin: 0 0 6px;
    font-size: 14px;
    color: var(--nx-mute);
  }
  .nx-hero__card-price {
    margin: 0 0 10px;
    font-weight: 700;
    font-size: 18px;
    color: var(--nx-ink);
  }
  .nx-hero__progress {
    height: 4px;
    border-radius: 999px;
    background: var(--nx-tint);
    overflow: hidden;
  }
  .nx-hero__progress span {
    display: block;
    width: 65%;
    height: 100%;
    background: var(--nx-orange);
  }

  .nx-hero__menu-row {
    display: flex;
    align-items: center;
    gap: 10px;
  }
  .nx-hero__menu-thumb {
    width: 36px;
    height: 36px;
    border-radius: 8px;
    background: var(--nx-tint);
    flex-shrink: 0;
  }
  .nx-hero__menu-copy {
    display: flex;
    flex-direction: column;
    flex: 1;
    min-width: 0;
  }
  .nx-hero__menu-name {
    font-weight: 700;
    font-size: 14px;
    color: var(--nx-ink);
  }
  .nx-hero__menu-price {
    font-size: 13px;
    color: var(--nx-mute);
  }
  .nx-hero__menu-add {
    width: 26px;
    height: 26px;
    border-radius: 50%;
    background: var(--nx-orange);
    color: var(--nx-cream);
    display: flex;
    align-items: center;
    justify-content: center;
    font-weight: 700;
    flex-shrink: 0;
  }

  .nx-hero__booking {
    border-left: 3px solid var(--nx-orange);
    padding-left: 12px;
  }
  .nx-hero__booking-title {
    margin: 0 0 4px;
    font-weight: 700;
    color: var(--nx-ink);
  }
  .nx-hero__booking-meta {
    margin: 0;
  }

  .nx-hero__strip {
    margin-top: 48px;
  }
  .nx-hero__strip-accent {
    color: var(--nx-orange);
  }

  @media (max-width: 960px) {
    .nx-hero__grid {
      grid-template-columns: 1fr;
    }
    .nx-hero__lead {
      padding-left: 0;
    }
    .nx-hero__visual {
      height: auto;
      display: flex;
      flex-direction: column;
      gap: 16px;
    }
    .nx-hero__visual-grid,
    .nx-hero__visual-path {
      display: none;
    }
    .nx-hero__card {
      position: static;
      width: 100%;
      max-width: 320px;
    }
  }

  @media (prefers-reduced-motion: reduce) {
    .nx-hero-anim {
      opacity: 1;
      animation: none;
    }
  }
</style>
