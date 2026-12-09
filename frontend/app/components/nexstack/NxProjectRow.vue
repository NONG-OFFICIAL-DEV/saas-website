<template>
  <div v-if="placeholder" class="nx-project-row nx-project-row--placeholder">
    <p class="nx-mono">{{ t('solutions.projects.placeholder_label') }}</p>
    <a href="#inquiry" class="nx-link">{{ t('solutions.projects.placeholder_cta') }} <NxArrowIcon /></a>
  </div>

  <article v-else class="nx-project-row" :class="{ 'nx-project-row--reverse': reverse }">
    <div class="nx-project-row__text">
      <div class="nx-project-row__chips">
        <span v-for="chip in chips" :key="chip" class="nx-project-row__chip">{{ chip }}</span>
      </div>
      <h3 class="nx-project-row__title">{{ title }}</h3>
      <a :href="href" class="nx-link">{{ t('solutions.projects.view_project_cta') }} <NxArrowIcon /></a>
    </div>
    <div class="nx-project-row__preview">
      <slot name="preview" />
    </div>
  </article>
</template>

<script setup lang="ts">
  const { t } = useI18n()

  defineProps<{
    title?: string
    chips?: string[]
    href?: string
    reverse?: boolean
    placeholder?: boolean
  }>()
</script>

<style scoped>
  .nx-project-row {
    padding: 48px 0;
    border-top: 1px solid var(--nx-line);
  }
  .nx-project-row:first-child {
    border-top: none;
    padding-top: 0;
  }

  .nx-project-row:not(.nx-project-row--placeholder) {
    display: grid;
    grid-template-columns: 0.8fr 1.2fr;
    gap: 48px;
    align-items: center;
  }

  .nx-project-row__text {
    order: 1;
    min-width: 0;
  }
  .nx-project-row__preview {
    order: 2;
    min-width: 0;
  }
  .nx-project-row--reverse .nx-project-row__text {
    order: 2;
  }
  .nx-project-row--reverse .nx-project-row__preview {
    order: 1;
  }

  .nx-project-row__chips {
    display: flex;
    flex-wrap: wrap;
    gap: 8px;
    margin-bottom: 16px;
  }
  .nx-project-row__chip {
    font-family: var(--nx-font-mono);
    font-size: 11px;
    text-transform: uppercase;
    letter-spacing: 0.08em;
    padding: 4px 10px;
    border: 1px solid var(--nx-line);
    border-radius: 6px;
    color: var(--nx-mute);
  }

  .nx-project-row__title {
    font-size: 28px;
    margin: 0 0 16px;
  }

  .nx-project-row--placeholder {
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    gap: 12px;
    text-align: center;
    border: 1.5px dashed var(--nx-line) !important;
    border-radius: 12px;
    padding: 56px 24px;
    margin-top: 48px;
  }

  @media (max-width: 860px) {
    .nx-project-row:not(.nx-project-row--placeholder) {
      grid-template-columns: 1fr;
      gap: 24px;
    }
    .nx-project-row__text,
    .nx-project-row--reverse .nx-project-row__text {
      order: 1;
    }
    .nx-project-row__preview,
    .nx-project-row--reverse .nx-project-row__preview {
      order: 2;
    }
  }
</style>
