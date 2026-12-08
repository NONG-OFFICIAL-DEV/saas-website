<template>
  <ol class="nx-timeline">
    <li
      v-for="(step, index) in steps"
      :key="step.number"
      class="nx-timeline__item"
      :class="{ 'is-last': index === steps.length - 1 }"
    >
      <div class="nx-timeline__rail" aria-hidden="true">
        <span class="nx-timeline__dot" :style="dotStyle(index)" />
        <span class="nx-timeline__line" :style="lineStyle(index)" />
      </div>
      <div class="nx-timeline__content" :style="contentStyle(index)">
        <span class="nx-mono nx-mono--accent nx-timeline__number">{{ step.number }}</span>
        <h3 class="nx-timeline__title">{{ step.title }}</h3>
        <p class="nx-timeline__desc">{{ step.description }}</p>
      </div>
    </li>
  </ol>
</template>

<script setup lang="ts">
  const props = defineProps<{
    steps: Array<{ number: string; title: string; description: string }>
  }>()

  // Every dot/line/content range is a slice of ONE shared scroll-through
  // progress of the whole <ol> (named view-timeline below) — not each
  // item animating independently — so "the line reaches a dot" and "that
  // dot pops" are the same moment on the same timeline, not separately
  // triggered coincidences.
  const DOT_WINDOW = 5
  const CONTENT_WINDOW = 6
  const START_PAD = 4
  // The whole sequence finishes within the first SPREAD% of the
  // container's scroll-through range, not spread across the full 0-100%.
  // It used to stretch to ~94% — meaning after step 2 settled, there was a
  // long stretch of scrolling (50%-88%) where nothing visibly changed
  // except a thin, barely-there line, which read as "finished after two
  // steps" even though a third was still coming. Finishing earlier leaves
  // a comfortable settled tail instead of a long mid-sequence dead zone.
  const SPREAD = 55

  function center(index: number) {
    const n = props.steps.length
    if (n <= 1) return 50
    return START_PAD + (index / (n - 1)) * SPREAD
  }

  function rangeStyle(start: number, end: number) {
    const clampedStart = Math.max(0, Math.min(100, start))
    const clampedEnd = Math.max(0, Math.min(100, end))
    return { animationRange: `${clampedStart}% ${clampedEnd}%` }
  }

  function dotStyle(index: number) {
    const c = center(index)
    return rangeStyle(c - DOT_WINDOW, c)
  }

  function lineStyle(index: number) {
    return rangeStyle(center(index), center(index + 1) - DOT_WINDOW)
  }

  function contentStyle(index: number) {
    const c = center(index)
    return rangeStyle(c, c + CONTENT_WINDOW)
  }
</script>

<style scoped>
  .nx-timeline {
    list-style: none;
    margin: 0;
    padding: 0;
    display: flex;
    flex-direction: column;
    /* Named so descendants (dot/line/content below) can each scrub against
       this one element's own scroll-through progress via animation-range,
       instead of each tracking its own independent entry into view. */
    view-timeline-name: --nx-steps-scrub;
  }

  .nx-timeline__item {
    display: flex;
    gap: 20px;
  }

  .nx-timeline__rail {
    display: flex;
    flex-direction: column;
    align-items: center;
    width: 14px;
    flex-shrink: 0;
  }

  .nx-timeline__dot {
    width: 14px;
    height: 14px;
    border-radius: 50%;
    background: var(--nx-orange);
    flex-shrink: 0;
  }

  .nx-timeline__line {
    width: 1.5px;
    flex: 1;
    margin-top: 4px;
    background: var(--nx-line);
  }
  .is-last .nx-timeline__line {
    visibility: hidden;
  }

  .nx-timeline__content {
    padding-bottom: 40px;
  }
  .is-last .nx-timeline__content {
    padding-bottom: 0;
  }

  .nx-timeline__number {
    display: block;
    margin-bottom: 8px;
  }

  .nx-timeline__title {
    font-size: 20px;
    margin: 0 0 6px;
  }

  .nx-timeline__desc {
    margin: 0;
    max-width: 30ch;
  }

  @media (min-width: 860px) {
    .nx-timeline {
      flex-direction: row;
    }
    .nx-timeline__item {
      flex-direction: column;
      flex: 1;
      gap: 24px;
    }
    .nx-timeline__rail {
      flex-direction: row;
      width: 100%;
      align-items: center;
    }
    .nx-timeline__line {
      width: auto;
      height: 1.5px;
      flex: 1;
      margin-top: 0;
      margin-left: 4px;
      transform-origin: left;
    }
    .nx-timeline__content {
      padding-bottom: 0;
    }

    /* Scrubbed to scroll position (animation-range ties progress directly
       to scroll, not a one-shot trigger) where supported; falls back to
       fully visible, static content with no transform/opacity otherwise. */
    @supports (animation-timeline: view()) {
      .nx-timeline__dot {
        transform: scale(0.3);
        opacity: 0;
        animation: nx-dot-pop 1ms linear both;
        animation-timeline: --nx-steps-scrub;
      }
      .nx-timeline__line {
        transform: scaleX(0);
        animation: nx-timeline-draw 1ms linear both;
        animation-timeline: --nx-steps-scrub;
      }
      .nx-timeline__content {
        opacity: 0;
        transform: translateY(14px);
        animation: nx-content-fade-up 1ms linear both;
        animation-timeline: --nx-steps-scrub;
      }
    }
  }

  @keyframes nx-timeline-draw {
    from {
      transform: scaleX(0);
    }
    to {
      transform: scaleX(1);
    }
  }
  @keyframes nx-dot-pop {
    from {
      transform: scale(0.3);
      opacity: 0;
    }
    to {
      transform: scale(1);
      opacity: 1;
    }
  }
  @keyframes nx-content-fade-up {
    from {
      opacity: 0;
      transform: translateY(14px);
    }
    to {
      opacity: 1;
      transform: translateY(0);
    }
  }

  /* No local prefers-reduced-motion override needed — nexstack.css's
     sitewide `.nx-page * { animation/transform/opacity: ... !important }`
     rule already neutralizes all of the above. */
</style>
