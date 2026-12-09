<template>
  <div class="nx-web-preview">
    <NxBrowserFrame>
      <div class="nx-web-preview__nav">
        <span class="nx-web-preview__crumb" />
        <span class="nx-web-preview__crumb nx-web-preview__crumb--sm" />
        <span class="nx-web-preview__crumb nx-web-preview__crumb--sm" />
      </div>
      <div class="nx-web-preview__hero">
        <span class="nx-web-preview__headline" />
        <span class="nx-web-preview__headline nx-web-preview__headline--short" />
        <button type="button" class="nx-btn nx-btn--primary nx-web-preview__cta">
          {{ t('solutions.web_preview.cta') }}
        </button>
      </div>
      <div class="nx-web-preview__tiles">
        <div v-for="n in 3" :key="n" class="nx-web-preview__tile">
          <span class="nx-web-preview__tile-thumb" />
          <span class="nx-web-preview__tile-line" />
          <span class="nx-web-preview__tile-price">{{ t('solutions.web_preview.price_placeholder') }}</span>
        </div>
      </div>
    </NxBrowserFrame>

    <div class="nx-web-preview__editor" aria-hidden="true">
      <p class="nx-mono">{{ t('solutions.web_preview.editor_field_label') }}</p>
      <p class="nx-web-preview__editor-field">{{ t('solutions.web_preview.editor_field_value') }}</p>
      <span class="nx-web-preview__editor-chip">{{ t('solutions.web_preview.editor_publish_chip') }}</span>
    </div>
  </div>
</template>

<script setup lang="ts">
  const { t } = useI18n()
</script>

<style scoped>
  .nx-web-preview {
    position: relative;
  }

  .nx-web-preview__nav {
    display: flex;
    gap: 16px;
    padding: 16px 20px;
    border-bottom: 1px solid var(--nx-line);
  }
  .nx-web-preview__crumb {
    width: 48px;
    height: 8px;
    border-radius: 4px;
    background: var(--nx-tint);
  }
  .nx-web-preview__crumb--sm {
    width: 32px;
  }

  .nx-web-preview__hero {
    padding: 28px 20px;
    display: flex;
    flex-direction: column;
    align-items: flex-start;
    gap: 10px;
  }
  .nx-web-preview__headline {
    display: block;
    width: 70%;
    height: 14px;
    border-radius: 4px;
    background: var(--nx-ink);
    opacity: 0.85;
  }
  .nx-web-preview__headline--short {
    width: 45%;
    opacity: 0.5;
  }
  .nx-web-preview__cta {
    margin-top: 10px;
    border: none;
  }

  .nx-web-preview__tiles {
    display: grid;
    grid-template-columns: repeat(3, 1fr);
    gap: 1px;
    background: var(--nx-line);
    border-top: 1px solid var(--nx-line);
  }
  .nx-web-preview__tile {
    background: var(--nx-surface);
    padding: 16px;
    display: flex;
    flex-direction: column;
    gap: 8px;
  }
  .nx-web-preview__tile-thumb {
    height: 48px;
    border-radius: 6px;
    background: var(--nx-tint);
  }
  .nx-web-preview__tile-line {
    height: 8px;
    width: 70%;
    border-radius: 4px;
    background: var(--nx-line);
  }
  .nx-web-preview__tile-price {
    font-family: var(--nx-font-mono);
    font-size: 11px;
    color: var(--nx-mute);
  }

  .nx-web-preview__editor {
    position: absolute;
    top: -18px;
    right: -18px;
    min-width: 160px;
    background: var(--nx-surface);
    border: 1.5px solid var(--nx-ink);
    border-radius: 12px;
    padding: 12px;
    box-shadow: 0 10px 24px rgba(23, 23, 23, 0.1);
  }
  .nx-web-preview__editor-field {
    margin: 6px 0 10px;
    font-size: 13px;
    font-weight: 700;
    color: var(--nx-ink);
    border-bottom: 1px solid var(--nx-line);
    padding-bottom: 6px;
  }
  .nx-web-preview__editor-chip {
    display: inline-block;
    font-size: 11px;
    font-weight: 700;
    color: var(--nx-orange);
    border: 1px solid var(--nx-orange);
    border-radius: 999px;
    padding: 2px 8px;
  }

  @media (max-width: 640px) {
    .nx-web-preview__editor {
      position: static;
      margin: 16px 0 0 auto;
      min-width: 160px;
    }
  }
</style>
