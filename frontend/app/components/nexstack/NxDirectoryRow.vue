<template>
  <li
    class="nx-directory-row"
    :class="{ 'is-hidden': !visible }"
    :style="{ order }"
    :inert="!visible"
  >
    <span class="nx-mono nx-mono--accent nx-directory-row__number" aria-hidden="true">{{ product.number }}</span>

    <span class="nx-directory-row__icon" aria-hidden="true">
      <NxProductIcon :id="product.id" />
    </span>

    <div class="nx-directory-row__copy">
      <h3 class="nx-directory-row__name">{{ product.name }}</h3>
      <p class="nx-directory-row__desc">{{ t(product.description) }}</p>
    </div>

    <span class="nx-mono nx-directory-row__categories">
      {{ product.categories.map((c) => t(categoryLabels[c])).join(' · ') }}
    </span>

    <span
      class="nx-directory-row__status"
      :class="product.status === 'coming-soon' ? 'is-neutral' : 'is-available'"
    >
      {{ t(statusLabels[product.status]) }}
    </span>

    <a :href="localePath(product.href)" class="nx-link nx-directory-row__link" :tabindex="visible ? 0 : -1">
      {{ t('products.common.explore') }} <NxArrowIcon />
    </a>
  </li>
</template>

<script setup lang="ts">
  import type { Product } from '~/config/products'
  import { categoryLabels, statusLabels } from '~/config/products'

  const { t } = useI18n()
  const localePath = useLocalePath()

  defineProps<{
    product: Product
    visible: boolean
    order: number
  }>()
</script>

<style scoped>
  .nx-directory-row {
    display: flex;
    align-items: center;
    gap: 20px;
    padding: 24px 0;
    border-top: 1px solid var(--nx-line);
    max-height: 160px;
    opacity: 1;
    overflow: hidden;
    transition:
      max-height 550ms ease,
      opacity 550ms ease,
      padding 550ms ease,
      border-color 550ms ease,
      background-color 200ms ease;
  }
  .nx-directory-row:hover {
    background: var(--nx-tint);
  }
  .nx-directory-row.is-hidden {
    max-height: 0;
    opacity: 0;
    padding-top: 0;
    padding-bottom: 0;
    border-top-color: transparent;
  }

  .nx-directory-row__number {
    flex-shrink: 0;
    width: 28px;
  }

  .nx-directory-row__icon {
    flex-shrink: 0;
    width: 44px;
    height: 44px;
    border: 1px solid var(--nx-line);
    border-radius: 8px;
    display: flex;
    align-items: center;
    justify-content: center;
    color: var(--nx-orange);
  }
  .nx-directory-row__icon :deep(svg) {
    width: 22px;
    height: 22px;
  }

  .nx-directory-row__copy {
    flex: 1;
    min-width: 0;
  }
  .nx-directory-row__name {
    font-size: 24px;
    margin: 0 0 4px;
  }
  .nx-directory-row__desc {
    margin: 0;
    font-size: 16px;
  }

  .nx-directory-row__categories {
    flex-shrink: 0;
    min-width: 180px;
  }

  .nx-directory-row__status {
    flex-shrink: 0;
    font-size: 12px;
    font-weight: 700;
    padding: 4px 10px;
    border-radius: 6px;
    white-space: nowrap;
  }
  .nx-directory-row__status.is-available {
    color: var(--nx-orange);
    border: 1px solid var(--nx-orange);
  }
  .nx-directory-row__status.is-neutral {
    color: var(--nx-mute);
    border: 1px solid var(--nx-line);
  }

  .nx-directory-row__link {
    flex-shrink: 0;
    margin-left: auto;
  }

  @media (max-width: 960px) {
    .nx-directory-row {
      flex-wrap: wrap;
      max-height: 280px;
    }
    .nx-directory-row__categories {
      width: auto;
      order: 1;
    }
    .nx-directory-row__status {
      order: 2;
    }
    .nx-directory-row__link {
      order: 3;
      margin-left: 0;
    }
  }
</style>
