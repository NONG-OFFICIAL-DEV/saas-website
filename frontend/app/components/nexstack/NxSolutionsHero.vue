<template>
  <section class="nx-solutions-hero">
    <div class="nx-container nx-solutions-hero__grid">
      <div class="nx-solutions-hero__left">
        <p class="nx-mono nx-mono--accent nx-solutions-hero__eyebrow nx-hero-anim" style="animation-delay: 0ms">
          {{ t('solutions.hero.eyebrow') }}
        </p>
        <h1 class="nx-solutions-hero__title">
          <span class="nx-solutions-hero__line nx-hero-anim" style="animation-delay: 120ms"
            >{{ t('solutions.hero.line1') }}</span
          >
          <span class="nx-solutions-hero__line nx-hero-anim" style="animation-delay: 240ms"
            >{{ t('solutions.hero.line2') }}</span
          >
          <span
            class="nx-solutions-hero__line nx-solutions-hero__line--accent nx-hero-anim"
            style="animation-delay: 360ms"
            >{{ t('solutions.hero.line3') }}</span
          >
        </h1>
      </div>

      <div class="nx-solutions-hero__right nx-hero-anim" style="animation-delay: 480ms">
        <p class="nx-solutions-hero__lead">
          {{ t('solutions.hero.lead') }}
        </p>
        <div class="nx-solutions-hero__actions">
          <a href="#inquiry" class="nx-btn nx-btn--primary">{{ t('solutions.hero.cta_primary') }} <NxArrowIcon /></a>
          <a href="#services" class="nx-btn nx-btn--outline">{{ t('solutions.hero.cta_secondary') }}</a>
        </div>
      </div>
    </div>

    <div class="nx-container nx-solutions-hero__rail-wrap nx-hero-anim" style="animation-delay: 600ms">
      <div class="nx-solutions-hero__rail">
        <span class="nx-solutions-hero__rail-dot" aria-hidden="true" />
      </div>
      <div class="nx-mono nx-solutions-hero__rail-labels">
        <span>{{ t('solutions.hero.rail_concept') }}</span>
        <span>{{ t('solutions.hero.rail_design') }}</span>
        <span>{{ t('solutions.hero.rail_development') }}</span>
        <span class="nx-solutions-hero__rail-live">{{ t('solutions.hero.rail_live') }}</span>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
  const { t } = useI18n()
</script>

<style scoped>
  .nx-solutions-hero {
    padding: 56px 0 72px;
  }

  .nx-solutions-hero__grid {
    display: grid;
    grid-template-columns: 1.2fr 420px;
    gap: 48px;
    align-items: end;
    margin-bottom: 56px;
  }

  .nx-solutions-hero__eyebrow {
    color: var(--nx-orange);
    margin: 0 0 20px;
  }

  .nx-solutions-hero__title {
    font-size: clamp(3.5rem, 10.4vw, 10.25rem);
    line-height: 0.88;
    margin: 0;
  }
  .nx-solutions-hero__line {
    display: block;
  }
  .nx-solutions-hero__line--accent {
    color: var(--nx-orange);
  }

  .nx-solutions-hero__right {
    display: flex;
    flex-direction: column;
    gap: 24px;
  }
  .nx-solutions-hero__lead {
    margin: 0;
  }
  .nx-solutions-hero__actions {
    display: flex;
    flex-wrap: wrap;
    gap: 16px;
  }

  .nx-hero-anim {
    opacity: 0;
    animation: nx-fade-up 750ms cubic-bezier(0.16, 1, 0.3, 1) forwards;
  }

  .nx-solutions-hero__rail {
    position: relative;
    height: 1.5px;
    background: var(--nx-ink);
    margin-bottom: 14px;
  }
  .nx-solutions-hero__rail-dot {
    position: absolute;
    top: 50%;
    left: 0;
    width: 10px;
    height: 10px;
    margin-top: -5px;
    border-radius: 50%;
    background: var(--nx-orange);
    animation: nx-rail-slide 6s ease-in-out infinite alternate;
  }
  @keyframes nx-rail-slide {
    from {
      left: 0%;
    }
    to {
      left: calc(100% - 10px);
    }
  }

  .nx-solutions-hero__rail-labels {
    display: flex;
    justify-content: space-between;
  }
  .nx-solutions-hero__rail-live {
    color: var(--nx-orange);
  }

  @media (max-width: 860px) {
    .nx-solutions-hero__grid {
      grid-template-columns: 1fr;
      align-items: start;
    }
  }

  @media (prefers-reduced-motion: reduce) {
    .nx-hero-anim {
      opacity: 1;
      animation: none;
    }
    .nx-solutions-hero__rail-dot {
      animation: none;
      left: 0;
    }
  }
</style>
