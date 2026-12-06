<template>
  <a :href="href" class="nx-service-tile" :style="{ gridColumn: `span ${span}` }">
    <div class="nx-service-tile__top">
      <span class="nx-service-tile__number nx-mono" aria-hidden="true">{{ number }}</span>
      <span class="nx-mono">{{ category }}</span>
    </div>
    <div class="nx-service-tile__illustration" aria-hidden="true">
      <slot name="illustration" />
    </div>
    <h3 class="nx-service-tile__name">{{ name }}</h3>
    <p class="nx-service-tile__desc">{{ description }}</p>
  </a>
</template>

<script setup lang="ts">
  defineProps<{
    number: string
    category: string
    name: string
    description: string
    href: string
    span: 7 | 5
  }>()
</script>

<style scoped>
  .nx-service-tile {
    display: flex;
    flex-direction: column;
    gap: 16px;
    padding: 28px;
    text-decoration: none;
    color: inherit;
    border-right: 1px solid var(--nx-line);
    border-bottom: 1px solid var(--nx-line);
    transition: background-color 200ms ease;
  }
  .nx-service-tile:hover {
    background: var(--nx-tint);
  }

  .nx-service-tile__top {
    display: flex;
    align-items: center;
    gap: 12px;
  }
  .nx-service-tile__number {
    color: var(--nx-orange);
  }

  .nx-service-tile__illustration {
    height: 72px;
    display: flex;
    align-items: center;
  }
  .nx-service-tile__illustration :deep(svg) {
    height: 100%;
    max-width: 100%;
  }

  .nx-service-tile__name {
    font-size: 22px;
    margin: 0;
  }
  .nx-service-tile__desc {
    margin: 0;
    font-size: 16px;
  }

  @media (max-width: 860px) {
    .nx-service-tile {
      grid-column: span 12 !important;
    }
  }
</style>
