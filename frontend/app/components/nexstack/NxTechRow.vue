<template>
  <div class="nx-tech-row">
    <span class="nx-mono nx-tech-row__category">{{ category }}</span>
    <div class="nx-tech-row__items">
      <span v-for="item in items" :key="item" class="nx-mono nx-tech-row__item">{{ item }}</span>
    </div>
  </div>
</template>

<script setup lang="ts">
  defineProps<{ category: string; items: string[] }>()
</script>

<style scoped>
  .nx-tech-row {
    display: flex;
    gap: 24px;
    padding: 20px 0;
    border-top: 1px solid var(--nx-line);
  }
  .nx-tech-row:first-child {
    border-top: none;
    padding-top: 0;
  }

  .nx-tech-row__category {
    flex: 0 0 150px;
    padding-top: 2px;
  }

  .nx-tech-row__items {
    display: flex;
    flex-wrap: wrap;
    gap: 10px 20px;
  }
  .nx-tech-row__item {
    color: var(--nx-ink);
    transition: color 200ms ease;
  }
  .nx-tech-row__item:hover {
    color: var(--nx-orange);
  }

  @media (max-width: 640px) {
    .nx-tech-row {
      flex-direction: column;
      gap: 10px;
    }
    .nx-tech-row__category {
      flex: none;
    }
  }
</style>
