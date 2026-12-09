<template>
  <div class="nx-lang-switch" role="group" :aria-label="t('common.language')">
    <a
      v-for="opt in options"
      :key="opt.code"
      :href="opt.href"
      :lang="opt.code"
      class="nx-lang-switch__option"
      :class="{ 'is-active': opt.code === locale }"
      :aria-current="opt.code === locale ? 'true' : undefined"
    >
      {{ opt.label }}
    </a>
  </div>
</template>

<script setup lang="ts">
  const { t, locale } = useI18n()
  const switchLocalePath = useSwitchLocalePath()

  const options = computed(() => [
    { code: 'en' as const, label: 'EN', href: switchLocalePath('en') },
    { code: 'km' as const, label: 'ខ្មែរ', href: switchLocalePath('km') }
  ])
</script>

<style scoped>
  .nx-lang-switch {
    display: inline-flex;
    align-items: stretch;
    border: 1px solid var(--nx-ink);
    border-radius: 8px;
    overflow: hidden;
    flex-shrink: 0;
  }

  .nx-lang-switch__option {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    min-width: 44px;
    min-height: 44px;
    padding: 0 14px;
    font-family: var(--nx-font-mono);
    font-size: 13px;
    font-weight: 600;
    color: var(--nx-ink);
    text-decoration: none;
    white-space: nowrap;
    transition:
      background-color 200ms ease,
      color 200ms ease;
  }
  .nx-lang-switch__option + .nx-lang-switch__option {
    border-left: 1px solid var(--nx-ink);
  }
  .nx-lang-switch__option:hover {
    background: var(--nx-tint);
  }
  .nx-lang-switch__option.is-active {
    background: var(--nx-ink);
    color: var(--nx-cream);
  }
  .nx-lang-switch__option.is-active:hover {
    background: var(--nx-ink);
  }
</style>
