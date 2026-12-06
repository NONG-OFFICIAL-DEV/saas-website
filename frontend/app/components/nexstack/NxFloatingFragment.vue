<template>
  <div class="nx-fragment nx-float" :style="{ animationDelay: delay }">
    <slot />
  </div>
</template>

<script setup lang="ts">
  withDefaults(defineProps<{ delay?: string }>(), { delay: '0s' })
</script>

<style scoped>
  .nx-fragment {
    border: 1.5px solid var(--nx-ink);
    border-radius: 12px;
    background: var(--nx-surface);
    box-shadow: 0 1px 0 var(--nx-line);
    padding: 14px;
  }
</style>
