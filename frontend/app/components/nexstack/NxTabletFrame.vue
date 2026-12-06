<template>
  <div class="nx-tablet-frame">
    <div class="nx-tablet-frame__screen nx-scroll-x">
      <slot />
    </div>
  </div>
</template>

<script setup lang="ts"></script>

<style scoped>
  .nx-tablet-frame {
    border: 1.5px solid var(--nx-frame-border, var(--nx-ink));
    border-radius: 20px;
    background: var(--nx-surface);
    padding: 16px;
    transition: border-color 500ms ease;
  }

  .nx-tablet-frame__screen {
    min-width: 0;
    border-radius: 8px;
  }
</style>
