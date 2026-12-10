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
    gap: 2px;
    border: 1px solid var(--nx-ink);
    border-radius: 10px;
    padding: 4px;
    box-sizing: border-box;
    flex-shrink: 0;
  }

  .nx-lang-switch__option {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    height: 36px;
    padding: 0 14px;
    border-radius: 6px;
    box-sizing: border-box;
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
  /* The "ខ្មែរ" option is Khmer-script text even while viewing the English
     page (it's the link that switches TO Khmer) — the sitewide
     `html[lang='km'] .nx-page { --nx-font-mono: ... }` override in
     nexstack.css only applies once you're already on a Khmer page, so on
     the English page this option fell back to the plain --nx-font-mono
     value (JetBrains Mono, no Khmer glyphs at all) and the browser
     substituted its own default Khmer font instead of Kantumruy Pro. This
     targets the option by its own `lang="km"` attribute (already set in
     the template) instead, so it always gets Kantumruy Pro regardless of
     which page's locale is currently active. */
  .nx-lang-switch__option:lang(km) {
    font-family: 'Kantumruy Pro', 'Kantumruy Pro Fallback', var(--nx-font-mono);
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
