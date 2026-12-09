<template>
  <article class="nx-product-row" :class="{ 'nx-product-row--reverse': reverse }">
    <div class="nx-product-row__text">
      <span class="nx-mono nx-mono--accent nx-product-row__number">{{ number }}</span>
      <h3 class="nx-product-row__name">{{ name }}</h3>
      <p class="nx-product-row__desc">{{ description }}</p>
      <a :href="href" class="nx-link">{{ t('home.product_row.explore') }} <NxArrowIcon /></a>
    </div>
    <div class="nx-product-row__preview">
      <div class="nx-product-row__preview-frame">
        <slot name="preview" />
      </div>
    </div>
  </article>
</template>

<script setup lang="ts">
  const { t } = useI18n()

  defineProps<{
    number: string
    name: string
    description: string
    href: string
    reverse?: boolean
  }>()
</script>

<style scoped>
  .nx-product-row {
    display: grid;
    grid-template-columns: 1fr 1.15fr;
    gap: 48px;
    align-items: center;
    padding: 56px 0;
    border-top: 1px solid var(--nx-line);
  }
  .nx-product-row:first-child {
    border-top: none;
    padding-top: 0;
  }

  .nx-product-row__text {
    order: 1;
  }
  .nx-product-row__preview {
    order: 2;
  }
  .nx-product-row--reverse .nx-product-row__text {
    order: 2;
  }
  .nx-product-row--reverse .nx-product-row__preview {
    order: 1;
  }

  .nx-product-row__number {
    display: block;
    margin-bottom: 12px;
  }

  .nx-product-row__name {
    font-size: 28px;
    margin: 0 0 12px;
  }

  .nx-product-row__desc {
    margin: 0 0 20px;
    max-width: 46ch;
  }

  .nx-product-row__preview-frame {
    transition: transform 500ms ease;
  }
  .nx-product-row:hover .nx-product-row__preview-frame {
    transform: translateY(-8px);
    --nx-frame-border: var(--nx-orange);
  }

  @media (max-width: 860px) {
    .nx-product-row,
    .nx-product-row--reverse {
      grid-template-columns: 1fr;
      gap: 28px;
    }
    .nx-product-row__text,
    .nx-product-row--reverse .nx-product-row__text {
      order: 1;
    }
    .nx-product-row__preview,
    .nx-product-row--reverse .nx-product-row__preview {
      order: 2;
    }
  }
</style>
