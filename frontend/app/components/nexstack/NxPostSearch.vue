<template>
  <div class="nx-post-search">
    <label class="nx-post-search__field">
      <svg
        class="nx-post-search__icon"
        viewBox="0 0 20 20"
        fill="none"
        stroke="currentColor"
        stroke-width="1.6"
        aria-hidden="true"
      >
        <circle cx="8.5" cy="8.5" r="6" />
        <path d="m17 17-4-4" stroke-linecap="round" />
      </svg>
      <span class="nx-visually-hidden">{{ t('resources.search.label') }}</span>
      <input
        type="search"
        class="nx-post-search__input"
        :placeholder="t('resources.search.placeholder')"
        :aria-label="t('resources.search.label')"
        :value="modelValue"
        @input="$emit('update:modelValue', ($event.target as HTMLInputElement).value)"
      />
    </label>
    <p class="nx-mono nx-post-search__count" aria-live="polite">{{ t('resources.search.count', { count }, count) }}</p>
  </div>
</template>

<script setup lang="ts">
  const { t } = useI18n()

  defineProps<{ modelValue: string; count: number }>()
  defineEmits<{ 'update:modelValue': [value: string] }>()
</script>

<style scoped>
  .nx-post-search {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 24px;
    flex-wrap: wrap;
    padding: 28px 0;
  }

  .nx-post-search__field {
    display: flex;
    align-items: center;
    gap: 10px;
    flex: 1 1 280px;
    max-width: 380px;
    border-bottom: 1.5px solid var(--nx-line);
    padding-bottom: 10px;
    transition: border-color 200ms ease;
  }
  .nx-post-search__field:focus-within {
    border-color: var(--nx-orange);
  }

  .nx-post-search__icon {
    width: 18px;
    height: 18px;
    flex-shrink: 0;
    color: var(--nx-mute);
  }

  .nx-post-search__input {
    flex: 1;
    min-width: 0;
    border: none;
    outline: none;
    background: none;
    font-family: var(--nx-font-body);
    font-size: 16px;
    color: var(--nx-ink);
  }
  .nx-post-search__input::placeholder {
    color: var(--nx-mute);
  }

  .nx-post-search__count {
    margin: 0;
    white-space: nowrap;
  }

  .nx-visually-hidden {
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
</style>
