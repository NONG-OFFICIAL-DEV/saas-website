<template>
  <div class="nx-form-success" role="status">
    <span class="nx-form-success__icon" aria-hidden="true">
      <svg viewBox="0 0 32 32" fill="none" stroke="var(--nx-orange)" stroke-width="1.5">
        <circle cx="16" cy="16" r="14.5" />
        <path d="M10 16.5l4 4 8-9" stroke-linecap="round" stroke-linejoin="round" />
      </svg>
    </span>

    <h3 class="nx-form-success__title">{{ t('contact.form.success_title') }}</h3>
    <p class="nx-form-success__lead">
      {{ t('contact.form.success_lead_before') }} <strong>{{ email }}</strong>
      {{ t('contact.form.success_lead_after') }}
    </p>

    <button type="button" class="nx-btn nx-btn--outline" @click="$emit('reset')">
      {{ t('contact.form.success_reset_cta') }}
    </button>
  </div>
</template>

<script setup lang="ts">
  const { t } = useI18n()

  defineProps<{ email: string }>()
  defineEmits<{ reset: [] }>()
</script>

<style scoped>
  .nx-form-success {
    padding: 40px 0;
    border-top: 1.5px solid var(--nx-ink);
    border-bottom: 1px solid var(--nx-line);
    animation: nx-fade-up 500ms cubic-bezier(0.16, 1, 0.3, 1) both;
  }

  .nx-form-success__icon {
    display: inline-flex;
    width: 40px;
    height: 40px;
    margin-bottom: 20px;
  }
  .nx-form-success__icon svg {
    width: 100%;
    height: 100%;
  }

  .nx-form-success__title {
    font-size: 26px;
    margin: 0 0 12px;
  }
  .nx-form-success__lead {
    margin: 0 0 28px;
    max-width: 48ch;
  }
  .nx-form-success__lead strong {
    color: var(--nx-ink);
  }

  @media (prefers-reduced-motion: reduce) {
    .nx-form-success {
      animation: none;
    }
  }
</style>
