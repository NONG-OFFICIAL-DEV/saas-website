<template>
  <ol class="nx-timeline">
    <li
      v-for="(step, index) in steps"
      :key="step.number"
      class="nx-timeline__item"
      :class="{ 'is-first': index === 0, 'is-last': index === steps.length - 1 }"
    >
      <div class="nx-timeline__rail" aria-hidden="true">
        <span class="nx-timeline__segment nx-timeline__segment--before" />
        <span class="nx-timeline__dot" />
        <span class="nx-timeline__segment nx-timeline__segment--after" />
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
    width: 20px;
    flex-shrink: 0;
  }

  .nx-timeline__segment {
    width: 1.5px;
    flex: 1;
    background: var(--nx-line);
  }

  .is-first .nx-timeline__segment--before,
  .is-last .nx-timeline__segment--after {
    visibility: hidden;
  }

  .nx-timeline__dot {
    width: 12px;
    height: 12px;
    border-radius: 50%;
    background: var(--nx-orange);
    flex-shrink: 0;
    margin: 4px 0;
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
    max-width: 32ch;
  }

  @media (min-width: 768px) {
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
    .nx-timeline__segment {
      height: 1.5px;
      width: auto;
    }
    .nx-timeline__content {
      padding-bottom: 0;
      text-align: center;
    }
    .nx-timeline__desc {
      margin-inline: auto;
    }
  }
</style>
