<template>
  <div class="nx-browser-frame">
    <div class="nx-browser-frame__bar">
      <span class="nx-browser-frame__dot" />
      <span class="nx-browser-frame__dot" />
      <span class="nx-browser-frame__dot" />
      <span class="nx-browser-frame__label nx-mono">{{ label }}</span>
    </div>
    <div class="nx-browser-frame__body nx-scroll-x">
      <slot />
    </div>
  </div>
</template>

<script setup lang="ts">
  withDefaults(defineProps<{ label?: string }>(), {
    label: 'Interface preview · example data'
  })
</script>

<style scoped>
  .nx-browser-frame {
    border: 1.5px solid var(--nx-frame-border, var(--nx-ink));
    border-radius: 12px;
    background: var(--nx-surface);
    overflow: hidden;
    transition:
      transform 500ms ease,
      border-color 500ms ease;
  }

  .nx-browser-frame__bar {
    display: flex;
    align-items: center;
    gap: 8px;
    padding: 10px 14px;
    background: var(--nx-tint);
    border-bottom: 1px solid var(--nx-line);
  }

  .nx-browser-frame__dot {
    width: 9px;
    height: 9px;
    border-radius: 50%;
    background: var(--nx-mute);
    opacity: 0.45;
  }

  .nx-browser-frame__label {
    margin-left: 8px;
  }

  .nx-browser-frame__body {
    min-width: 0;
  }
</style>
