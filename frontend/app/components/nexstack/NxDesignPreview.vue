<template>
  <NxBrowserFrame :label="t('solutions.preview.design_file_label')">
    <div class="nx-design-preview">
      <div class="nx-design-preview__chips">
        <span class="nx-design-preview__chip">{{ t('solutions.preview.wireframes') }}</span>
        <span class="nx-design-preview__chip">{{ t('solutions.preview.high_fidelity_ui') }}</span>
        <span class="nx-design-preview__chip">{{ t('solutions.preview.clickable_prototype') }}</span>
      </div>

      <svg
        class="nx-design-preview__flow nx-scroll-x"
        viewBox="0 0 640 160"
        role="img"
        :aria-label="t('solutions.preview.flow_svg_aria')"
      >
        <g fill="none" stroke="var(--nx-ink)" stroke-width="1.5">
          <rect x="16" y="20" width="160" height="120" rx="6" />
          <line x1="32" y1="44" x2="160" y2="44" />
          <line x1="32" y1="60" x2="120" y2="60" />
          <rect x="32" y="80" width="40" height="40" rx="3" />
          <rect x="80" y="80" width="40" height="40" rx="3" />

          <rect x="260" y="8" width="90" height="144" rx="10" />
          <line x1="278" y1="28" x2="332" y2="28" />
          <rect x="278" y="48" width="54" height="54" rx="4" />
          <rect x="278" y="110" width="54" height="16" rx="3" />

          <rect x="440" y="20" width="184" height="120" rx="6" />
          <line x1="456" y1="40" x2="608" y2="40" />
          <rect x="456" y="56" width="50" height="68" rx="3" />
          <rect x="514" y="56" width="50" height="30" rx="3" />
          <rect x="514" y="94" width="50" height="30" rx="3" />
        </g>
        <g stroke="var(--nx-orange)" stroke-width="1.5" stroke-dasharray="3 5" fill="none">
          <path d="M176 80 L260 80" />
          <path d="M350 80 L440 80" />
        </g>
      </svg>

      <div class="nx-design-preview__system">
        <div class="nx-design-preview__panel">
          <p class="nx-mono">{{ t('solutions.preview.type_scale') }}</p>
          <p class="nx-design-preview__type nx-design-preview__type--lg">Aa</p>
          <p class="nx-design-preview__type nx-design-preview__type--md">Aa</p>
          <p class="nx-design-preview__type nx-design-preview__type--sm">Aa</p>
        </div>
        <div class="nx-design-preview__panel">
          <p class="nx-mono">{{ t('solutions.preview.colour') }}</p>
          <div class="nx-design-preview__swatches">
            <span class="nx-design-preview__swatch" style="background: var(--nx-ink)" />
            <span class="nx-design-preview__swatch" style="background: var(--nx-orange)" />
            <span class="nx-design-preview__swatch" style="background: var(--nx-tint)" />
          </div>
        </div>
        <div class="nx-design-preview__panel">
          <p class="nx-mono">{{ t('solutions.preview.components') }}</p>
          <span class="nx-btn nx-btn--primary nx-design-preview__mini-btn">{{ t('solutions.preview.button') }}</span>
          <span class="nx-design-preview__mini-input">{{ t('solutions.preview.input_field') }}</span>
        </div>
        <div class="nx-design-preview__panel">
          <p class="nx-mono">{{ t('solutions.preview.spacing_scale') }}</p>
          <div class="nx-design-preview__spacing">
            <span v-for="n in 4" :key="n" :style="{ width: n * 10 + 'px' }" />
          </div>
        </div>
      </div>
    </div>
  </NxBrowserFrame>
</template>

<script setup lang="ts">
  const { t } = useI18n()
</script>

<style scoped>
  .nx-design-preview {
    padding: 20px;
  }

  .nx-design-preview__chips {
    display: flex;
    flex-wrap: wrap;
    gap: 8px;
    margin-bottom: 18px;
  }
  .nx-design-preview__chip {
    font-size: 12px;
    font-weight: 600;
    padding: 5px 12px;
    border: 1px solid var(--nx-line);
    border-radius: 6px;
    color: var(--nx-body);
  }

  .nx-design-preview__flow {
    width: 100%;
    height: auto;
    min-width: 560px;
    display: block;
    margin-bottom: 24px;
  }

  .nx-design-preview__system {
    display: grid;
    grid-template-columns: repeat(4, 1fr);
    gap: 1px;
    background: var(--nx-line);
    border: 1px solid var(--nx-line);
    border-radius: 8px;
    overflow: hidden;
  }
  .nx-design-preview__panel {
    background: var(--nx-surface);
    padding: 14px;
    display: flex;
    flex-direction: column;
    gap: 8px;
  }

  .nx-design-preview__type {
    margin: 0;
    color: var(--nx-ink);
    font-family: var(--nx-font-heading);
    font-weight: 800;
  }
  .nx-design-preview__type--lg {
    font-size: 26px;
  }
  .nx-design-preview__type--md {
    font-size: 18px;
  }
  .nx-design-preview__type--sm {
    font-size: 13px;
  }

  .nx-design-preview__swatches {
    display: flex;
    gap: 6px;
  }
  .nx-design-preview__swatch {
    width: 22px;
    height: 22px;
    border-radius: 6px;
    border: 1px solid var(--nx-line);
  }

  .nx-design-preview__mini-btn {
    font-size: 12px;
    padding: 0 12px;
    min-height: 28px;
  }
  .nx-design-preview__mini-input {
    font-size: 12px;
    color: var(--nx-mute);
    border-bottom: 1.5px solid var(--nx-line);
    padding-bottom: 6px;
  }

  .nx-design-preview__spacing {
    display: flex;
    align-items: flex-end;
    gap: 4px;
    height: 24px;
  }
  .nx-design-preview__spacing span {
    display: block;
    height: 6px;
    background: var(--nx-orange);
    border-radius: 2px;
  }

  @media (max-width: 640px) {
    .nx-design-preview__system {
      grid-template-columns: repeat(2, 1fr);
    }
  }
</style>
