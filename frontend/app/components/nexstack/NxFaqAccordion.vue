<template>
  <section class="nx-section nx-faq">
    <div class="nx-container nx-faq__grid">
      <div class="nx-reveal">
        <span class="nx-mono nx-mono--accent">FAQ</span>
        <h2 class="nx-faq__title">Quick answers.</h2>
      </div>

      <div class="nx-faq__list nx-reveal">
        <div
          v-for="(item, index) in items"
          :key="item.q"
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
              {{ item.q }}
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
              <p>{{ item.a }}</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
  import { ref } from 'vue'

  const items = [
    {
      q: 'What types of projects do you work on?',
      a: 'Business and portfolio websites, online stores, landing pages, custom business systems, mobile apps and UI/UX design. If it doesn\'t fit neatly, send it anyway.'
    },
    {
      q: 'How do we get started?',
      a: "Send the form or message me on Telegram. I reply with a few questions, then share a simple plan with scope, timeline and cost. Nothing starts until you're happy with it."
    },
    {
      q: 'Do you provide ongoing support?',
      a: '[CONFIRM: your support options]'
    }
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
