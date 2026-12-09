<template>
  <section class="nx-section nx-faq">
    <div class="nx-container nx-faq__grid">
      <div class="nx-reveal">
        <span class="nx-mono nx-mono--accent">{{ t('solutions.faq.eyebrow') }}</span>
        <h2 class="nx-faq__title">{{ t('solutions.faq.title') }}</h2>
      </div>

      <div class="nx-faq__list nx-reveal">
        <NxFaqItem v-for="item in items" :key="item.question" v-bind="item" />
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
  import { computed } from 'vue'

  const { t } = useI18n()

  const items = computed(() => [
    {
      question: t('solutions.faq.q1'),
      answer: t('solutions.faq.a1')
    },
    {
      question: t('solutions.faq.q2'),
      answer: t('solutions.faq.a2')
    },
    {
      question: t('solutions.faq.q3'),
      answer: t('solutions.faq.a3')
    },
    {
      question: t('solutions.faq.q4'),
      answer: t('solutions.faq.a4')
    },
    {
      question: t('solutions.faq.q5'),
      answer: t('solutions.faq.a5')
    },
    {
      question: t('solutions.faq.q6'),
      answer: t('solutions.faq.a6')
    }
  ])
</script>

<style scoped>
  .nx-faq__grid {
    display: grid;
    grid-template-columns: 0.8fr 1.2fr;
    gap: 48px;
  }
  .nx-faq__title {
    font-size: clamp(1.75rem, 4vw, 2.75rem);
    margin: 10px 0 0;
  }

  @media (max-width: 860px) {
    .nx-faq__grid {
      grid-template-columns: 1fr;
      gap: 24px;
    }
  }
</style>
