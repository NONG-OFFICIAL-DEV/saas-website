<template>
  <section id="directory" class="nx-section nx-product-directory">
    <div class="nx-container">
      <div class="nx-product-directory__head nx-reveal">
        <div>
          <span class="nx-mono nx-mono--accent">{{ t('products.directory.eyebrow') }}</span>
          <h2 class="nx-product-directory__title">{{ t('products.directory.title') }}</h2>
        </div>
        <p class="nx-product-directory__side">
          {{ t('products.directory.side') }}
        </p>
      </div>

      <NxCategoryTabs
        v-model="category"
        :tabs="translatedCategoryTabs"
        :count="categoryCount"
        :aria-label="t('common.filter_categories')"
        class="nx-reveal"
      />

      <NxFilterBar
        v-model:search="search"
        v-model:availability="availability"
        v-model:sort="sort"
        class="nx-reveal"
      />

      <p class="nx-product-directory__count" aria-live="polite">
        {{ visibleCount }}
        {{ visibleCount === 1 ? t('products.directory.unit_singular') : t('products.directory.unit_plural') }}
      </p>

      <ul class="nx-product-directory__list nx-reveal">
        <NxDirectoryRow
          v-for="row in rows"
          :key="row.product.id"
          :product="row.product"
          :visible="row.visible"
          :order="row.order"
        />
      </ul>

      <div v-if="!hasResults" class="nx-product-directory__empty">
        <p>{{ t('products.directory.empty_message') }}</p>
        <button type="button" class="nx-btn nx-btn--outline" @click="reset">
          {{ t('products.directory.reset_button') }}
        </button>
      </div>

      <p class="nx-mono nx-product-directory__note">{{ t('products.directory.note') }}</p>
    </div>
  </section>
</template>

<script setup lang="ts">
  import { computed } from 'vue'
  import { categoryTabs } from '~/config/products'
  import { useProductFilter } from '~/composables/useProductFilter'

  const { t } = useI18n()

  const translatedCategoryTabs = computed(() =>
    categoryTabs.map((tab) => ({ id: tab.id, label: t(tab.label) }))
  )

  const { category, availability, search, sort, rows, visibleCount, hasResults, categoryCount, reset } =
    useProductFilter()
</script>

<style scoped>
  .nx-product-directory__head {
    display: grid;
    grid-template-columns: 1.5fr 1fr;
    gap: 32px;
    align-items: end;
    margin-bottom: 40px;
  }
  .nx-product-directory__title {
    font-size: clamp(1.75rem, 4vw, 2.75rem);
    margin: 10px 0 0;
  }
  .nx-product-directory__side {
    color: var(--nx-mute);
    font-size: 17px;
    max-width: 38ch;
  }

  .nx-product-directory__count {
    margin: 20px 0 0;
    font-size: 14px;
    color: var(--nx-mute);
  }

  .nx-product-directory__list {
    list-style: none;
    margin: 8px 0 0;
    padding: 0;
  }

  .nx-product-directory__empty {
    text-align: center;
    padding: 56px 24px;
  }
  .nx-product-directory__empty p {
    margin: 0 0 20px;
    color: var(--nx-mute);
  }

  .nx-product-directory__note {
    margin-top: 32px;
  }

  @media (max-width: 640px) {
    .nx-product-directory__head {
      grid-template-columns: 1fr;
    }
  }
</style>
