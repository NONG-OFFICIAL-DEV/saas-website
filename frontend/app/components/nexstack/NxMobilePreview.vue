<template>
  <div class="nx-mobile-preview">
    <NxPhoneFrame class="nx-mobile-preview__phone">
      <p class="nx-mono">iOS</p>
      <p class="nx-mobile-preview__title">{{ t('solutions.preview.your_bookings') }}</p>
      <div class="nx-mobile-preview__row" v-for="n in 2" :key="n">
        <span class="nx-mobile-preview__row-thumb" />
        <span class="nx-mobile-preview__row-copy">
          <strong>{{ t('solutions.preview.portrait_session_bracket') }}</strong>
          <span>{{ t('solutions.preview.booking_time_meta') }}</span>
        </span>
      </div>
      <button type="button" class="nx-btn nx-btn--primary nx-mobile-preview__cta">
        {{ t('solutions.preview.new_booking') }}
      </button>
    </NxPhoneFrame>

    <NxPhoneFrame class="nx-mobile-preview__phone nx-mobile-preview__phone--offset">
      <p class="nx-mono">Android</p>
      <p class="nx-mobile-preview__title">{{ t('solutions.preview.booking_detail') }}</p>
      <div class="nx-mobile-preview__detail">
        <span class="nx-mobile-preview__detail-row"
          ><strong>{{ t('solutions.preview.client_label') }}</strong> {{ t('solutions.preview.name_bracket') }}</span
        >
        <span class="nx-mobile-preview__detail-row"
          ><strong>{{ t('solutions.preview.service_label') }}</strong> {{ t('solutions.preview.portrait_session') }}</span
        >
        <span class="nx-mobile-preview__detail-row"
          ><strong>{{ t('solutions.preview.time_label') }}</strong> {{ t('solutions.preview.booking_time_meta') }}</span
        >
      </div>
    </NxPhoneFrame>
  </div>
</template>

<script setup lang="ts">
  const { t } = useI18n()
</script>

<style scoped>
  .nx-mobile-preview {
    display: flex;
    align-items: flex-start;
    justify-content: center;
    gap: 32px;
    flex-wrap: wrap;
  }

  .nx-mobile-preview__phone {
    max-width: 220px;
  }
  .nx-mobile-preview__phone--offset {
    margin-top: 48px;
  }

  .nx-mobile-preview__title {
    font-weight: 700;
    color: var(--nx-ink);
    margin: 4px 0 14px;
  }

  .nx-mobile-preview__row {
    display: flex;
    align-items: center;
    gap: 10px;
    padding: 8px 0;
    border-top: 1px solid var(--nx-line);
    font-size: 12px;
  }
  .nx-mobile-preview__row:first-of-type {
    border-top: none;
  }
  .nx-mobile-preview__row-thumb {
    width: 28px;
    height: 28px;
    border-radius: 8px;
    background: var(--nx-tint);
    flex-shrink: 0;
  }
  .nx-mobile-preview__row-copy {
    display: flex;
    flex-direction: column;
    color: var(--nx-mute);
  }
  .nx-mobile-preview__row-copy strong {
    color: var(--nx-ink);
    font-size: 13px;
  }

  .nx-mobile-preview__cta {
    width: 100%;
    margin-top: 12px;
    border: none;
  }

  .nx-mobile-preview__detail {
    display: flex;
    flex-direction: column;
    gap: 10px;
    font-size: 13px;
  }
  .nx-mobile-preview__detail-row {
    display: flex;
    flex-direction: column;
    gap: 2px;
    padding-bottom: 10px;
    border-bottom: 1px solid var(--nx-line);
    color: var(--nx-body);
  }
  .nx-mobile-preview__detail-row strong {
    font-family: var(--nx-font-mono);
    font-size: 10px;
    text-transform: uppercase;
    letter-spacing: 0.08em;
    color: var(--nx-mute);
  }

  @media (max-width: 640px) {
    .nx-mobile-preview__phone--offset {
      margin-top: 0;
    }
  }
</style>
