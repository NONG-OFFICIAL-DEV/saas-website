<template>
  <div class="nx-cloud-preview">
    <NxTerminalFrame class="nx-cloud-preview__terminal">
      <p><span class="nx-cloud-preview__prompt">$</span> docker compose up</p>
      <p><span class="nx-cloud-preview__prompt">$</span> git push origin main</p>
      <p class="nx-cloud-preview__dim">{{ t('solutions.preview.pipeline_running') }}</p>
    </NxTerminalFrame>

    <div class="nx-cloud-preview__status">
      <p class="nx-mono nx-cloud-preview__status-title">{{ t('solutions.preview.pipeline_status') }}</p>
      <div class="nx-cloud-preview__row">
        <span>{{ t('solutions.preview.build') }}</span>
        <span class="nx-cloud-preview__chip is-done">{{ t('solutions.preview.passed') }}</span>
      </div>
      <div class="nx-cloud-preview__row">
        <span>{{ t('solutions.preview.test') }}</span>
        <span class="nx-cloud-preview__chip is-done">{{ t('solutions.preview.passed') }}</span>
      </div>
      <div class="nx-cloud-preview__row">
        <span>{{ t('solutions.preview.deploy') }}</span>
        <span class="nx-cloud-preview__chip is-running">{{ t('solutions.preview.running') }}</span>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
  const { t } = useI18n()
</script>

<style scoped>
  .nx-cloud-preview {
    display: flex;
    gap: 20px;
    flex-wrap: wrap;
  }

  .nx-cloud-preview__terminal {
    flex: 1.4 1 320px;
    min-width: 0;
  }
  .nx-cloud-preview__terminal :deep(p) {
    margin: 0 0 8px;
  }
  .nx-cloud-preview__prompt {
    color: var(--nx-orange);
    margin-right: 6px;
  }
  .nx-cloud-preview__dim {
    color: var(--nx-mute);
  }

  .nx-cloud-preview__status {
    flex: 1 1 220px;
    min-width: 0;
    border: 1px solid var(--nx-line);
    border-radius: 12px;
    padding: 18px;
  }
  .nx-cloud-preview__status-title {
    margin: 0 0 14px;
  }
  .nx-cloud-preview__row {
    display: flex;
    align-items: center;
    justify-content: space-between;
    padding: 10px 0;
    border-top: 1px solid var(--nx-line);
    font-size: 14px;
    color: var(--nx-ink);
  }
  .nx-cloud-preview__row:first-of-type {
    border-top: none;
  }

  .nx-cloud-preview__chip {
    font-size: 12px;
    font-weight: 700;
    padding: 3px 10px;
    border-radius: 6px;
  }
  .nx-cloud-preview__chip.is-done {
    color: var(--nx-orange);
    border: 1px solid var(--nx-orange);
  }
  .nx-cloud-preview__chip.is-running {
    color: var(--nx-cream);
    background: var(--nx-orange);
    animation: nx-blink 1.6s ease-in-out infinite;
  }

  @keyframes nx-blink {
    0%,
    100% {
      opacity: 1;
    }
    50% {
      opacity: 0.5;
    }
  }
</style>
