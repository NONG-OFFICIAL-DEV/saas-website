<template>
  <div class="nx-category-tabs nx-scroll-x">
    <div class="nx-category-tabs__row" role="tablist" :aria-label="ariaLabel ?? t('common.filter_categories')">
      <button
        v-for="tab in tabs"
        :key="tab.id"
        type="button"
        role="tab"
        :aria-selected="modelValue === tab.id"
        class="nx-category-tabs__tab"
        :class="{ 'is-active': modelValue === tab.id }"
        @click="$emit('update:modelValue', tab.id)"
      >
        {{ tab.label }}
        <span class="nx-mono nx-category-tabs__count">{{ count(tab.id) }}</span>
      </button>
    </div>
  </div>
</template>

<script setup lang="ts">
  defineProps<{
    tabs: Array<{ id: string; label: string }>
    modelValue: string
    count: (id: string) => number
    ariaLabel?: string
  }>()

  defineEmits<{ 'update:modelValue': [id: string] }>()

  const { t } = useI18n()
</script>

<style scoped>
  .nx-category-tabs {
    border-top: 1.5px solid var(--nx-ink);
  }

  .nx-category-tabs__row {
    display: flex;
    width: max-content;
    min-width: 100%;
  }

  .nx-category-tabs__tab {
    display: flex;
    align-items: center;
    gap: 8px;
    flex-shrink: 0;
    padding: 18px 20px;
    margin-top: -1.5px;
    border: none;
    border-top: 3px solid transparent;
    background: none;
    font-family: var(--nx-font-body);
    font-size: 15px;
    font-weight: 600;
    color: var(--nx-mute);
    cursor: pointer;
    min-height: 44px;
    white-space: nowrap;
    transition:
      color 200ms ease,
      border-color 200ms ease;
  }
  .nx-category-tabs__tab:hover {
    color: var(--nx-ink);
  }
  .nx-category-tabs__tab.is-active {
    color: var(--nx-ink);
    border-top-color: var(--nx-orange);
  }

  .nx-category-tabs__count {
    color: var(--nx-mute);
  }
</style>
