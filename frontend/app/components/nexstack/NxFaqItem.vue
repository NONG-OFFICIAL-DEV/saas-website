<template>
  <details class="nx-faq-item">
    <summary class="nx-faq-item__summary">
      <span class="nx-faq-item__question">{{ question }}</span>
      <span class="nx-faq-item__icon" aria-hidden="true">+</span>
    </summary>
    <p class="nx-faq-item__answer">{{ answer }}</p>
  </details>
</template>

<script setup lang="ts">
  defineProps<{ question: string; answer: string }>()
</script>

<style scoped>
  .nx-faq-item {
    border-top: 1px solid var(--nx-line);
    padding: 20px 0;
  }
  .nx-faq-item:first-of-type {
    border-top: none;
    padding-top: 0;
  }

  .nx-faq-item__summary {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 16px;
    cursor: pointer;
    list-style: none;
    min-height: 44px;
    font-weight: 700;
    color: var(--nx-ink);
  }
  .nx-faq-item__summary::-webkit-details-marker {
    display: none;
  }

  .nx-faq-item__icon {
    flex-shrink: 0;
    color: var(--nx-orange);
    font-size: 20px;
    line-height: 1;
    transition: transform 250ms ease;
  }
  .nx-faq-item[open] .nx-faq-item__icon {
    transform: rotate(45deg);
  }

  .nx-faq-item__answer {
    margin: 14px 0 0;
    max-width: 56ch;
  }
</style>
