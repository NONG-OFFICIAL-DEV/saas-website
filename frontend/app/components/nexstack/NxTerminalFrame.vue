<template>
  <div class="nx-terminal-frame">
    <div class="nx-terminal-frame__bar">
      <span class="nx-terminal-frame__dot" />
      <span class="nx-terminal-frame__dot" />
      <span class="nx-terminal-frame__dot" />
      <span class="nx-terminal-frame__label nx-mono">{{ label }}</span>
    </div>
    <div class="nx-terminal-frame__body nx-scroll-x">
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
  .nx-terminal-frame {
    border: 1.5px solid var(--nx-frame-border, var(--nx-ink));
    border-radius: 12px;
    background: var(--nx-surface);
    overflow: hidden;
    transition: border-color 500ms ease;
  }

  .nx-terminal-frame__bar {
    display: flex;
    align-items: center;
    gap: 8px;
    padding: 10px 14px;
    background: var(--nx-tint);
    border-bottom: 1px solid var(--nx-line);
  }
  .nx-terminal-frame__dot {
    width: 9px;
    height: 9px;
    border-radius: 50%;
    background: var(--nx-mute);
    opacity: 0.45;
  }
  .nx-terminal-frame__label {
    margin-left: 8px;
  }

  .nx-terminal-frame__body {
    min-width: 0;
    padding: 18px 20px;
    font-family: var(--nx-font-mono);
    font-size: 13px;
    line-height: 1.8;
    color: var(--nx-ink);
  }
</style>
