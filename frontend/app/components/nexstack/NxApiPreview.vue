<template>
  <div class="nx-api-preview">
    <NxTerminalFrame class="nx-api-preview__request">
      <template #default>
        <div class="nx-api-preview__request-head">
          <span class="nx-api-preview__method">POST</span>
          <span>/orders</span>
          <span class="nx-api-preview__status">201</span>
        </div>
        <pre class="nx-api-preview__json">{
  "order_id": "[ORDER_ID]",
  "customer": "[NAME]",
  "total": "[AMOUNT]",
  "status": "created"
}</pre>
      </template>
    </NxTerminalFrame>

    <div class="nx-api-preview__status-list">
      <p class="nx-mono nx-api-preview__status-title">{{ t('solutions.preview.integration_status') }}</p>
      <div class="nx-api-preview__row">
        <span>{{ t('solutions.preview.payments') }}</span>
        <span class="nx-api-preview__chip">{{ t('solutions.preview.live') }}</span>
      </div>
      <div class="nx-api-preview__row">
        <span>{{ t('solutions.preview.accounting') }}</span>
        <span class="nx-api-preview__chip">{{ t('solutions.preview.synced') }}</span>
      </div>
      <div class="nx-api-preview__row">
        <span>{{ t('solutions.preview.messaging') }}</span>
        <span class="nx-api-preview__chip">{{ t('solutions.preview.synced') }}</span>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
  const { t } = useI18n()
</script>

<style scoped>
  .nx-api-preview {
    display: flex;
    gap: 20px;
    flex-wrap: wrap;
  }

  .nx-api-preview__request {
    flex: 1.4 1 320px;
    min-width: 0;
  }
  .nx-api-preview__request-head {
    display: flex;
    align-items: center;
    gap: 10px;
    margin-bottom: 12px;
  }
  .nx-api-preview__method {
    color: var(--nx-orange);
    font-weight: 700;
  }
  .nx-api-preview__status {
    margin-left: auto;
    font-size: 12px;
    font-weight: 700;
    padding: 2px 8px;
    border: 1px solid var(--nx-orange);
    border-radius: 6px;
    color: var(--nx-orange);
  }
  .nx-api-preview__json {
    margin: 0;
    white-space: pre-wrap;
    font-family: inherit;
    font-size: 12.5px;
    color: var(--nx-body);
  }

  .nx-api-preview__status-list {
    flex: 1 1 220px;
    min-width: 0;
    border: 1px solid var(--nx-line);
    border-radius: 12px;
    padding: 18px;
  }
  .nx-api-preview__status-title {
    margin: 0 0 14px;
  }
  .nx-api-preview__row {
    display: flex;
    align-items: center;
    justify-content: space-between;
    padding: 10px 0;
    border-top: 1px solid var(--nx-line);
    font-size: 14px;
    color: var(--nx-ink);
  }
  .nx-api-preview__row:first-of-type {
    border-top: none;
  }
  .nx-api-preview__chip {
    font-size: 12px;
    font-weight: 700;
    padding: 3px 10px;
    border-radius: 6px;
    color: var(--nx-orange);
    border: 1px solid var(--nx-orange);
  }
</style>
