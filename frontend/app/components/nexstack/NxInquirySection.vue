<template>
  <section id="inquiry" class="nx-section nx-inquiry">
    <div class="nx-container nx-inquiry__grid">
      <div class="nx-inquiry__copy nx-reveal">
        <h2 class="nx-inquiry__title">
          {{ t('solutions.inquiry.title_line1') }}
          <span class="nx-inquiry__accent">{{ t('solutions.inquiry.title_accent') }}</span>
        </h2>
        <p class="nx-inquiry__lead">
          {{ t('solutions.inquiry.lead') }}
        </p>
        <p class="nx-mono nx-inquiry__email">{{ t('solutions.inquiry.email_prompt') }}</p>
      </div>

      <div class="nx-reveal">
        <NxInquiryForm />
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
  const { t } = useI18n()
</script>

<style scoped>
  .nx-inquiry__grid {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 56px;
    align-items: start;
  }

  .nx-inquiry__title {
    font-size: clamp(2.25rem, 7vw, 7.75rem);
    line-height: 0.95;
    margin: 0 0 20px;
  }
  .nx-inquiry__accent {
    color: var(--nx-orange);
  }

  .nx-inquiry__lead {
    margin: 0 0 20px;
    max-width: 46ch;
  }

  .nx-inquiry__email {
    margin: 0;
  }

  @media (max-width: 860px) {
    .nx-inquiry__grid {
      grid-template-columns: 1fr;
      gap: 32px;
    }
  }
</style>
