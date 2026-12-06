<template>
  <div class="nx-phone-frame">
    <div class="nx-phone-frame__notch" aria-hidden="true" />
    <div class="nx-phone-frame__screen nx-scroll-x">
      <slot />
    </div>
  </div>
</template>

<script setup lang="ts"></script>

<style scoped>
  .nx-phone-frame {
    position: relative;
    width: 100%;
    max-width: 300px;
    margin-inline: auto;
    border: 1.5px solid var(--nx-frame-border, var(--nx-ink));
    border-radius: 34px;
    background: var(--nx-surface);
    padding: 14px 14px 20px;
    transition: border-color 500ms ease;
  }

  .nx-phone-frame__notch {
    width: 72px;
    height: 6px;
    border-radius: 999px;
    background: var(--nx-ink);
    opacity: 0.85;
    margin: 0 auto 14px;
  }

  .nx-phone-frame__screen {
    min-width: 0;
  }
</style>
