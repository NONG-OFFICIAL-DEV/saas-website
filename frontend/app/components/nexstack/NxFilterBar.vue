<template>
  <div class="nx-filter-bar">
    <label class="nx-filter-bar__search">
      <svg
        class="nx-filter-bar__search-icon"
        viewBox="0 0 24 24"
        aria-hidden="true"
        fill="none"
        stroke="currentColor"
        stroke-width="1.5"
        stroke-linecap="round"
        stroke-linejoin="round"
      >
        <circle cx="11" cy="11" r="7" />
        <path d="m21 21-4.3-4.3" />
      </svg>
      <span class="nx-sr-only">{{ t('products.filter.search_label') }}</span>
      <input
        type="search"
        :aria-label="t('products.filter.search_label')"
        :placeholder="t('products.filter.search_placeholder')"
        :value="search"
        @input="$emit('update:search', ($event.target as HTMLInputElement).value)"
      />
    </label>

    <div class="nx-filter-bar__chips" role="group" :aria-label="t('products.filter.availability_group_aria')">
      <button
        v-for="option in availabilityOptions"
        :key="option.id"
        type="button"
        class="nx-filter-bar__chip"
        :class="{ 'is-active': availability === option.id }"
        :aria-pressed="availability === option.id"
        @click="$emit('update:availability', option.id)"
      >
        {{ t(option.labelKey) }}
      </button>
    </div>

    <div class="nx-filter-bar__chips" role="group" :aria-label="t('products.filter.sort_group_aria')">
      <button
        v-for="option in sortOptions"
        :key="option.id"
        type="button"
        class="nx-filter-bar__chip"
        :class="{ 'is-active': sort === option.id }"
        :aria-pressed="sort === option.id"
        @click="$emit('update:sort', option.id)"
      >
        {{ t(option.labelKey) }}
      </button>
    </div>
  </div>
</template>

<script setup lang="ts">
  const { t } = useI18n()

  defineProps<{
    search: string
    availability: string
    sort: string
  }>()

  defineEmits<{
    'update:search': [value: string]
    'update:availability': [value: string]
    'update:sort': [value: string]
  }>()

  const availabilityOptions = [
    { id: 'all', labelKey: 'products.filter.availability_all' },
    { id: 'available-now', labelKey: 'products.filter.availability_now' },
    { id: 'coming-soon', labelKey: 'products.common.coming_soon' }
  ]

  const sortOptions = [
    { id: 'featured', labelKey: 'products.filter.sort_featured' },
    { id: 'az', labelKey: 'products.filter.sort_az' }
  ]
</script>

<style scoped>
  .nx-sr-only {
    position: absolute;
    width: 1px;
    height: 1px;
    padding: 0;
    margin: -1px;
    overflow: hidden;
    clip: rect(0, 0, 0, 0);
    white-space: nowrap;
    border: 0;
  }

  .nx-filter-bar {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    gap: 20px 32px;
    padding: 24px 0;
  }

  .nx-filter-bar__search {
    display: flex;
    align-items: center;
    gap: 10px;
    flex: 1 1 240px;
    border-bottom: 1.5px solid var(--nx-line);
    padding-bottom: 10px;
    transition: border-color 200ms ease;
  }
  .nx-filter-bar__search:focus-within {
    border-color: var(--nx-orange);
  }
  .nx-filter-bar__search-icon {
    width: 18px;
    height: 18px;
    flex-shrink: 0;
    color: var(--nx-mute);
  }
  .nx-filter-bar__search input {
    flex: 1;
    min-height: 44px;
    border: none;
    background: none;
    font-family: var(--nx-font-body);
    font-size: 16px;
    color: var(--nx-ink);
  }
  .nx-filter-bar__search input:focus {
    outline: none;
  }

  .nx-filter-bar__chips {
    display: flex;
    gap: 8px;
  }

  .nx-filter-bar__chip {
    min-height: 44px;
    padding: 0 16px;
    border: 1px solid var(--nx-line);
    border-radius: 8px;
    background: none;
    font-family: var(--nx-font-body);
    font-size: 14px;
    font-weight: 600;
    color: var(--nx-body);
    cursor: pointer;
    transition:
      background-color 200ms ease,
      color 200ms ease,
      border-color 200ms ease;
  }
  .nx-filter-bar__chip:hover {
    border-color: var(--nx-orange);
  }
  .nx-filter-bar__chip.is-active {
    background: var(--nx-ink);
    border-color: var(--nx-ink);
    color: var(--nx-cream);
  }
</style>
