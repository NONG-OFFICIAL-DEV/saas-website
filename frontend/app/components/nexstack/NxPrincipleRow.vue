<template>
  <div class="nx-principle-row">
    <span class="nx-principle-row__icon" aria-hidden="true">
      <slot name="icon" />
    </span>
    <div class="nx-principle-row__copy">
      <h3 class="nx-principle-row__title">{{ title }}</h3>
      <p class="nx-principle-row__desc">{{ description }}</p>
    </div>
  </div>
</template>

<script setup lang="ts">
  defineProps<{ title: string; description: string }>()
</script>

<style scoped>
  .nx-principle-row {
    display: flex;
    align-items: flex-start;
    gap: 24px;
    padding: 32px 0;
    border-top: 1px solid var(--nx-line);
  }
  .nx-principle-row:first-child {
    border-top: none;
    padding-top: 0;
  }

  .nx-principle-row__icon {
    display: flex;
    align-items: center;
    justify-content: center;
    width: 32px;
    height: 32px;
    flex-shrink: 0;
    color: var(--nx-orange);
  }
  .nx-principle-row__icon :deep(svg) {
    width: 32px;
    height: 32px;
  }

  .nx-principle-row__title {
    font-size: 22px;
    margin: 0 0 6px;
  }

  .nx-principle-row__desc {
    margin: 0;
    max-width: 48ch;
  }

  @media (max-width: 640px) {
    .nx-principle-row {
      gap: 16px;
    }
  }
</style>
