<template>
  <ul class="nx-contact-info">
    <li class="nx-contact-info__row">
      <span class="nx-contact-info__icon" aria-hidden="true">
        <svg viewBox="0 0 26 26" fill="none" stroke="currentColor" stroke-width="1.5">
          <rect x="2" y="5" width="22" height="16" rx="2" />
          <path d="M3 7l10 8 10-8" stroke-linecap="round" stroke-linejoin="round" />
        </svg>
      </span>
      <span class="nx-contact-info__body">
        <span class="nx-mono nx-contact-info__label">{{ t('contact.info.email_label') }}</span>
        <!-- TODO: replace with the real address once provided -->
        <a href="#" class="nx-contact-info__value nx-contact-info__link">[YOUR EMAIL]</a>
      </span>
    </li>

    <li class="nx-contact-info__row">
      <span class="nx-contact-info__icon" aria-hidden="true">
        <svg viewBox="0 0 26 26" fill="none" stroke="currentColor" stroke-width="1.5">
          <path
            d="M23 3 2 11l7 3 2 7 3-4 6 4Z"
            stroke-linecap="round"
            stroke-linejoin="round"
          />
        </svg>
      </span>
      <span class="nx-contact-info__body">
        <span class="nx-mono nx-contact-info__label">{{ t('contact.info.telegram_label') }}</span>
        <span class="nx-contact-info__value">[@YOUR_TELEGRAM]</span>
      </span>
    </li>

    <li class="nx-contact-info__row">
      <span class="nx-contact-info__icon" aria-hidden="true">
        <svg viewBox="0 0 26 26" fill="none" stroke="currentColor" stroke-width="1.5">
          <path
            d="M13 24s9-7.5 9-14.5a9 9 0 1 0-18 0C4 16.5 13 24 13 24Z"
            stroke-linecap="round"
            stroke-linejoin="round"
          />
          <circle cx="13" cy="9.5" r="3" />
        </svg>
      </span>
      <span class="nx-contact-info__body">
        <span class="nx-mono nx-contact-info__label">{{ t('contact.info.location_label') }}</span>
        <span class="nx-contact-info__value">{{ t('contact.info.location_value') }}</span>
      </span>
    </li>

    <li class="nx-contact-info__row">
      <span class="nx-contact-info__icon" aria-hidden="true">
        <svg viewBox="0 0 26 26" fill="none" stroke="currentColor" stroke-width="1.5">
          <circle cx="13" cy="13" r="10.5" />
          <path d="M13 7v6l4 3" stroke-linecap="round" stroke-linejoin="round" />
        </svg>
      </span>
      <span class="nx-contact-info__body">
        <span class="nx-mono nx-contact-info__label">{{ t('contact.info.availability_label') }}</span>
        <span class="nx-contact-info__value">{{ t('contact.info.availability_value') }}</span>
        <span class="nx-contact-info__note">{{ t('contact.info.availability_note') }}</span>
      </span>
    </li>
  </ul>
</template>

<script setup lang="ts">
  const { t } = useI18n()
</script>

<style scoped>
  .nx-contact-info {
    list-style: none;
    margin: 0;
    padding: 0;
    border-top: 1px solid var(--nx-line);
  }

  .nx-contact-info__row {
    display: flex;
    align-items: flex-start;
    gap: 20px;
    padding: 24px 0;
    border-bottom: 1px solid var(--nx-line);
  }

  .nx-contact-info__icon {
    display: inline-flex;
    width: 26px;
    height: 26px;
    flex-shrink: 0;
    color: var(--nx-orange);
    margin-top: 2px;
  }
  .nx-contact-info__icon svg {
    width: 100%;
    height: 100%;
  }

  .nx-contact-info__body {
    display: flex;
    flex-direction: column;
    gap: 6px;
  }

  .nx-contact-info__value {
    font-family: var(--nx-font-heading);
    font-weight: 600;
    font-size: 18px;
    color: var(--nx-ink);
  }
  .nx-contact-info__link {
    text-decoration: none;
    transition: color 200ms ease;
  }
  .nx-contact-info__link:hover {
    color: var(--nx-orange);
  }

  .nx-contact-info__note {
    font-size: 14px;
    color: var(--nx-mute);
  }
</style>
