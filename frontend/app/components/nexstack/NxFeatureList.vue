<template>
  <ul
    class="nx-feature-list"
    :class="direction === 'row' ? 'nx-feature-list--row' : 'nx-feature-list--column'"
  >
    <li v-for="(item, index) in items" :key="item.title" class="nx-feature-list__item">
      <span v-if="numbered" class="nx-feature-list__index nx-mono" aria-hidden="true">
        {{ String(index + 1).padStart(2, '0') }}
      </span>
      <span v-else-if="lettered" class="nx-feature-list__index nx-mono" aria-hidden="true">
        {{ String.fromCharCode(97 + index) }}
      </span>
      <div class="nx-feature-list__copy">
        <p class="nx-feature-list__title">{{ item.title }}</p>
        <p v-if="item.description" class="nx-feature-list__desc">{{ item.description }}</p>
      </div>
    </li>
  </ul>
</template>

<script setup lang="ts">
  defineProps<{
    items: Array<{ title: string; description?: string }>
    direction?: 'row' | 'column'
    numbered?: boolean
    lettered?: boolean
  }>()
</script>

<style scoped>
  .nx-feature-list {
    list-style: none;
    margin: 0;
    padding: 0;
  }

  /* Row — e.g. Checkout · Inventory · Orders · Reports under a frame */
  .nx-feature-list--row {
    display: flex;
    flex-wrap: wrap;
  }
  .nx-feature-list--row .nx-feature-list__item {
    flex: 1 1 0;
    text-align: center;
    padding: 18px 16px;
    border-left: 1px solid var(--nx-line);
  }
  .nx-feature-list--row .nx-feature-list__item:first-child {
    border-left: none;
  }
  .nx-feature-list--row .nx-feature-list__title {
    font-weight: 700;
    color: var(--nx-ink);
    font-size: 15px;
  }

  /* Column — numbered or plain divider list */
  .nx-feature-list--column .nx-feature-list__item {
    display: flex;
    align-items: baseline;
    gap: 20px;
    padding: 20px 0;
    border-top: 1px solid var(--nx-line);
  }
  .nx-feature-list--column .nx-feature-list__item:first-child {
    border-top: none;
    padding-top: 0;
  }
  .nx-feature-list__index {
    flex-shrink: 0;
    color: var(--nx-orange);
    min-width: 24px;
  }
  .nx-feature-list__title {
    font-weight: 700;
    color: var(--nx-ink);
    margin: 0;
  }
  .nx-feature-list__desc {
    margin: 4px 0 0;
    color: var(--nx-body);
    font-size: 16px;
  }

  @media (max-width: 640px) {
    .nx-feature-list--row {
      flex-direction: column;
    }
    .nx-feature-list--row .nx-feature-list__item {
      border-left: none;
      border-top: 1px solid var(--nx-line);
      text-align: left;
    }
    .nx-feature-list--row .nx-feature-list__item:first-child {
      border-top: none;
    }
  }
</style>
