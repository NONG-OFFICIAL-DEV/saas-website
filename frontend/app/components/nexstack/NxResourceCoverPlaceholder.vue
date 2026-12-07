<template>
  <div class="nx-resource-cover-placeholder" aria-hidden="true">
    <div
      v-for="(row, index) in rows"
      :key="index"
      class="nx-resource-cover-placeholder__row"
    >
      <span
        class="nx-resource-cover-placeholder__box"
        :class="{ 'is-checked': row.checked }"
      >
        <svg v-if="row.checked" viewBox="0 0 16 16" fill="none">
          <path
            d="M3.5 8.5 6.5 11.5 12.5 4.5"
            stroke="currentColor"
            stroke-width="1.8"
            stroke-linecap="round"
            stroke-linejoin="round"
          />
        </svg>
      </span>
      <span class="nx-resource-cover-placeholder__line" :style="{ width: row.width }" />
    </div>
    <div class="nx-resource-cover-placeholder__progress">
      <span />
    </div>
  </div>
</template>

<script setup lang="ts">
  const rows = [
    { checked: true, width: '70%' },
    { checked: true, width: '55%' },
    { checked: false, width: '80%' },
    { checked: false, width: '40%' }
  ]
</script>

<style scoped>
  .nx-resource-cover-placeholder {
    padding: 28px;
    display: flex;
    flex-direction: column;
    gap: 18px;
  }

  .nx-resource-cover-placeholder__row {
    display: flex;
    align-items: center;
    gap: 14px;
  }

  .nx-resource-cover-placeholder__box {
    width: 20px;
    height: 20px;
    flex-shrink: 0;
    border-radius: 5px;
    border: 1.5px solid var(--nx-line);
    display: flex;
    align-items: center;
    justify-content: center;
  }
  .nx-resource-cover-placeholder__box.is-checked {
    border-color: var(--nx-orange);
    color: var(--nx-orange);
    background: color-mix(in srgb, var(--nx-orange) 12%, transparent);
  }
  .nx-resource-cover-placeholder__box svg {
    width: 12px;
    height: 12px;
  }

  .nx-resource-cover-placeholder__line {
    height: 10px;
    border-radius: 999px;
    background: var(--nx-line);
  }

  .nx-resource-cover-placeholder__progress {
    margin-top: 8px;
    height: 6px;
    border-radius: 999px;
    background: var(--nx-line);
    overflow: hidden;
  }
  .nx-resource-cover-placeholder__progress span {
    display: block;
    width: 55%;
    height: 100%;
    background: var(--nx-orange);
  }
</style>
