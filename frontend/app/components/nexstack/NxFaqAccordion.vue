<template>
  <section class="nx-section nx-faq">
    <div class="nx-container nx-faq__grid">
      <div class="nx-reveal">
        <span class="nx-mono nx-mono--accent">{{ t('contact.faq.eyebrow') }}</span>
        <h2 class="nx-faq__title">{{ t('contact.faq.title') }}</h2>
      </div>

      <div class="nx-faq__list nx-reveal">
        <div
          v-for="(item, index) in items"
          :key="item.qKey"
          class="nx-faq__item"
          :class="{ 'is-open': openIndex === index }"
        >
          <h3 class="nx-faq__question">
            <button
              type="button"
              :id="`nx-faq-q-${index}`"
              :aria-expanded="openIndex === index"
              :aria-controls="`nx-faq-panel-${index}`"
              @click="toggle(index)"
            >
              {{ t(item.qKey) }}
              <span class="nx-faq__icon" aria-hidden="true">+</span>
            </button>
          </h3>
          <div
            :id="`nx-faq-panel-${index}`"
            class="nx-faq__panel"
            role="region"
            :aria-labelledby="`nx-faq-q-${index}`"
          >
            <div class="nx-faq__panel-inner">
              <p>{{ t(item.aKey) }}</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
  import { ref } from 'vue'

  const { t } = useI18n()

  const items = [
    { qKey: 'contact.faq.q1_question', aKey: 'contact.faq.q1_answer' },
    { qKey: 'contact.faq.q2_question', aKey: 'contact.faq.q2_answer' },
    { qKey: 'contact.faq.q3_question', aKey: 'contact.faq.q3_answer' }
  ]

  const openIndex = ref<number | null>(null)
  function toggle(index: number) {
    openIndex.value = openIndex.value === index ? null : index
  }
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

  .nx-faq__list {
    border-top: 1.5px solid var(--nx-ink);
  }

  .nx-faq__item {
    border-bottom: 1px solid var(--nx-line);
  }

  .nx-faq__question {
    margin: 0;
  }
  .nx-faq__question button {
    width: 100%;
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 16px;
    padding: 22px 0;
    background: none;
    border: none;
    cursor: pointer;
    text-align: left;
    font-family: var(--nx-font-body);
    font-size: 18px;
    font-weight: 600;
    color: var(--nx-ink);
    min-height: 44px;
  }

  .nx-faq__icon {
    flex-shrink: 0;
    color: var(--nx-orange);
    font-size: 22px;
    line-height: 1;
    transition: transform 300ms ease;
  }
  .nx-faq__item.is-open .nx-faq__icon {
    transform: rotate(45deg);
  }

  .nx-faq__panel {
    display: grid;
    grid-template-rows: 0fr;
    transition: grid-template-rows 450ms ease;
  }
  .nx-faq__item.is-open .nx-faq__panel {
    grid-template-rows: 1fr;
  }
  .nx-faq__panel-inner {
    overflow: hidden;
    min-height: 0;
  }
  .nx-faq__panel-inner p {
    margin: 0 0 22px;
    max-width: 56ch;
  }

  @media (max-width: 640px) {
    .nx-faq__grid {
      grid-template-columns: 1fr;
    }
  }
</style>
