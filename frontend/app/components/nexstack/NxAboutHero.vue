<template>
  <section class="nx-about-hero">
    <div class="nx-container">
      <p class="nx-mono nx-mono--accent nx-about-hero__eyebrow nx-hero-anim" style="animation-delay: 0ms">
        About
      </p>
      <h1 class="nx-about-hero__title nx-hero-anim" style="animation-delay: 120ms">
        A developer who turns ideas into
        <span class="nx-about-hero__accent">digital experiences.</span>
      </h1>

      <div class="nx-about-hero__panel nx-hero-anim" style="animation-delay: 240ms">
        <div class="nx-about-hero__left">
          <p class="nx-about-hero__lead">
            Nexstack is an independent freelance brand focused on building modern websites,
            applications, and digital solutions that help businesses grow.
          </p>
          <div class="nx-about-hero__actions">
            <a href="/contact" class="nx-btn nx-btn--primary">Work with me <NxArrowIcon /></a>
            <a href="#what" class="nx-btn nx-btn--outline">What I do</a>
          </div>
        </div>

        <div class="nx-about-hero__right">
          <div class="nx-about-hero__photo" aria-hidden="true">
            <span class="nx-mono">[Your photo]</span>
          </div>
          <dl class="nx-about-hero__facts">
            <div class="nx-about-hero__fact">
              <dt class="nx-mono">Based in</dt>
              <dd>Phnom Penh, Cambodia</dd>
            </div>
            <div class="nx-about-hero__fact">
              <dt class="nx-mono">Working as</dt>
              <dd>Independent developer</dd>
            </div>
            <div class="nx-about-hero__fact">
              <dt class="nx-mono">Status</dt>
              <dd>[Add availability]</dd>
            </div>
          </dl>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts"></script>

<style scoped>
  .nx-about-hero {
    padding: 112px 0 104px;
  }

  .nx-about-hero__eyebrow {
    margin: 0 0 20px;
  }

  .nx-about-hero__title {
    font-size: clamp(2.875rem, 8vw, 8rem);
    line-height: 0.92;
    /* max-width: 1100px; */
    margin: 0;
  }
  .nx-about-hero__accent {
    color: var(--nx-orange);
  }

  .nx-about-hero__panel {
    display: grid;
    grid-template-columns: 1.4fr 1fr;
    gap: 48px;
    align-items: start;
    margin-top: 72px;
    padding-top: 48px;
    border-top: 1px solid var(--nx-line);
  }

  .nx-about-hero__lead {
    font-size: clamp(19px, 1.9vw, 24px);
    max-width: 44ch;
    margin: 0 0 28px;
  }

  .nx-about-hero__actions {
    display: flex;
    flex-wrap: wrap;
    gap: 16px;
  }

  .nx-about-hero__right {
    display: flex;
    gap: 20px;
    border: 1px solid var(--nx-line);
    border-radius: 10px;
    padding: 20px;
  }

  .nx-about-hero__photo {
    flex-shrink: 0;
    width: 160px;
    aspect-ratio: 4 / 5;
    display: flex;
    align-items: center;
    justify-content: center;
    text-align: center;
    padding: 8px;
    border: 1.5px dashed var(--nx-line);
    border-radius: 10px;
  }

  .nx-about-hero__facts {
    flex: 1;
    min-width: 0;
    margin: 0;
    align-self: center;
  }
  .nx-about-hero__fact {
    display: flex;
    justify-content: space-between;
    align-items: baseline;
    gap: 12px;
    padding: 10px 0;
    border-top: 1px solid var(--nx-line);
  }
  .nx-about-hero__fact:first-child {
    border-top: none;
    padding-top: 0;
  }
  .nx-about-hero__fact dd {
    margin: 0;
    color: var(--nx-ink);
    font-size: 14px;
    text-align: right;
  }

  .nx-hero-anim {
    opacity: 0;
    animation: nx-fade-up 750ms cubic-bezier(0.16, 1, 0.3, 1) forwards;
  }

  @media (max-width: 760px) {
    .nx-about-hero__panel {
      grid-template-columns: 1fr;
    }
    .nx-about-hero__right {
      flex-direction: column;
    }
  }

  @media (prefers-reduced-motion: reduce) {
    .nx-hero-anim {
      opacity: 1;
      animation: none;
    }
  }
</style>
