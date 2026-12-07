<template>
  <ol class="nx-timeline">
    <li
      v-for="(step, index) in steps"
      :key="step.number"
      class="nx-timeline__item"
      :class="{ 'is-last': index === steps.length - 1 }"
    >
      <div class="nx-timeline__rail" aria-hidden="true">
        <span class="nx-timeline__dot" />
        <span class="nx-timeline__line" />
      </div>
      <div class="nx-timeline__content">
        <span class="nx-mono nx-timeline__number">{{ step.number }}</span>
        <h3 class="nx-timeline__title">{{ step.title }}</h3>
        <p class="nx-timeline__desc">{{ step.description }}</p>
      </div>
    </li>
  </ol>
</template>

<script setup lang="ts">
  defineProps<{
    steps: Array<{ number: string; title: string; description: string }>
  }>()
</script>

<style scoped>
  .nx-timeline {
    list-style: none;
    margin: 0;
    padding: 0;
    display: flex;
    flex-direction: column;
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

    /* Line draws in on scroll where scroll-driven animations are supported;
       falls back to a fully visible static line (no transform) otherwise. */
    @supports (animation-timeline: view()) {
      .nx-timeline__line {
        transform: scaleX(0);
        animation: nx-timeline-draw 500ms var(--nx-ease, cubic-bezier(0.16, 1, 0.3, 1)) both;
        animation-timeline: view();
        animation-range: entry 0% cover 40%;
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
</style>
