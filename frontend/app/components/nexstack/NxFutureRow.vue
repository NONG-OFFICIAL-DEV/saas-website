<template>
  <article class="nx-future-row">
    <div class="nx-future-row__head">
      <span class="nx-future-row__icon" aria-hidden="true">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round">
          <path d="M12 5v14M5 12h14" />
        </svg>
      </span>
      <div>
        <span class="nx-mono">{{ t('products.future.category_line') }}</span>
        <h3 class="nx-future-row__name">{{ t('products.future.name') }}</h3>
      </div>
      <span class="nx-future-row__chip">{{ t('products.common.coming_soon') }}</span>
    </div>

    <p class="nx-future-row__desc">{{ t('products.future.description') }}</p>

    <div class="nx-future-row__slots">
      <span class="nx-future-row__slot">{{ t('products.future.slot_05') }}</span>
      <span class="nx-future-row__slot">{{ t('products.future.slot_06') }}</span>
      <a :href="localePath('/solutions#inquiry')" class="nx-future-row__slot nx-future-row__slot--cta">
        {{ t('products.future.suggest_cta') }}
      </a>
    </div>
  </article>
</template>

<script setup lang="ts">
  const { t } = useI18n()
  const localePath = useLocalePath()
</script>

<style scoped>
  .nx-future-row {
    grid-column: 1 / -1;
    min-width: 0;
    padding: 32px;
    border-right: 1px solid var(--nx-line);
    border-bottom: 1px solid var(--nx-line);
  }

  .nx-future-row__head {
    display: flex;
    align-items: center;
    gap: 16px;
    margin-bottom: 12px;
  }
  .nx-future-row__icon {
    display: inline-flex;
    width: 44px;
    height: 44px;
    flex-shrink: 0;
    border: 1.5px dashed var(--nx-line);
    border-radius: 8px;
    align-items: center;
    justify-content: center;
    color: var(--nx-mute);
  }
  .nx-future-row__icon svg {
    width: 20px;
    height: 20px;
  }
  .nx-future-row__name {
    margin: 2px 0 0;
    font-size: 22px;
  }
  .nx-future-row__chip {
    margin-left: auto;
    font-size: 12px;
    font-weight: 700;
    padding: 4px 10px;
    border-radius: 6px;
    border: 1px solid var(--nx-line);
    color: var(--nx-mute);
    flex-shrink: 0;
  }

  .nx-future-row__desc {
    margin: 0 0 24px;
    max-width: 52ch;
  }

  .nx-future-row__slots {
    display: grid;
    grid-template-columns: repeat(3, 1fr);
    gap: 16px;
  }
  .nx-future-row__slot {
    display: flex;
    align-items: center;
    justify-content: center;
    min-height: 64px;
    border: 1.5px dashed var(--nx-line);
    border-radius: 8px;
    color: var(--nx-mute);
    font-size: 14px;
    text-decoration: none;
  }
  .nx-future-row__slot--cta {
    border-color: var(--nx-orange);
    color: var(--nx-orange);
    font-weight: 600;
    transition: background-color 200ms ease;
  }
  .nx-future-row__slot--cta:hover {
    background: var(--nx-tint);
  }

  @media (max-width: 640px) {
    .nx-future-row__slots {
      grid-template-columns: 1fr;
    }
    .nx-future-row__head {
      flex-wrap: wrap;
    }
    .nx-future-row__chip {
      margin-left: 60px;
    }
  }
</style>
