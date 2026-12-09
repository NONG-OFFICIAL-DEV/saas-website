<template>
  <div class="nx-process-tabs">
    <div class="nx-process-tabs__row" :aria-label="t('solutions.process.tabs_aria_label')">
      <button
        v-for="(step, index) in steps"
        :key="step.number"
        type="button"
        class="nx-process-tabs__tab"
        :class="{ 'is-active': index === activeIndex }"
        :aria-pressed="index === activeIndex"
        @click="activeIndex = index"
      >
        <span class="nx-mono nx-process-tabs__number">{{ step.number }}</span>
        <span class="nx-process-tabs__title">{{ step.title }}</span>
      </button>
    </div>

    <div class="nx-process-tabs__panel">
      <div class="nx-process-tabs__copy">
        <span class="nx-mono">{{ t('solutions.process.step_label') }} {{ active.number }}</span>
        <h3 class="nx-process-tabs__headline">{{ active.headline }}</h3>
        <p class="nx-process-tabs__paragraph">{{ active.paragraph }}</p>
      </div>
      <div class="nx-process-tabs__deliverables">
        <span class="nx-mono nx-process-tabs__deliverables-label">{{ t('solutions.process.deliverables_label') }}</span>
        <NxFeatureList :items="active.deliverables.map((label) => ({ title: label }))" />
      </div>
    </div>

    <p class="nx-mono nx-process-tabs__note">{{ t('solutions.process.note') }}</p>
  </div>
</template>

<script setup lang="ts">
  import { computed, ref } from 'vue'

  const { t } = useI18n()

  const steps = computed(() => [
    {
      number: '01',
      title: t('solutions.process.step1_title'),
      headline: t('solutions.process.step1_headline'),
      paragraph: t('solutions.process.step1_paragraph'),
      deliverables: [
        t('solutions.process.step1_deliverable1'),
        t('solutions.process.step1_deliverable2'),
        t('solutions.process.step1_deliverable3')
      ]
    },
    {
      number: '02',
      title: t('solutions.process.step2_title'),
      headline: t('solutions.process.step2_headline'),
      paragraph: t('solutions.process.step2_paragraph'),
      deliverables: [
        t('solutions.process.step2_deliverable1'),
        t('solutions.process.step2_deliverable2'),
        t('solutions.process.step2_deliverable3')
      ]
    },
    {
      number: '03',
      title: t('solutions.process.step3_title'),
      headline: t('solutions.process.step3_headline'),
      paragraph: t('solutions.process.step3_paragraph'),
      deliverables: [
        t('solutions.process.step3_deliverable1'),
        t('solutions.process.step3_deliverable2'),
        t('solutions.process.step3_deliverable3')
      ]
    },
    {
      number: '04',
      title: t('solutions.process.step4_title'),
      headline: t('solutions.process.step4_headline'),
      paragraph: t('solutions.process.step4_paragraph'),
      deliverables: [
        t('solutions.process.step4_deliverable1'),
        t('solutions.process.step4_deliverable2'),
        t('solutions.process.step4_deliverable3')
      ]
    }
  ])

  const activeIndex = ref(0)
  const active = computed(() => steps.value[activeIndex.value]!)
</script>

<style scoped>
  .nx-process-tabs__row {
    display: grid;
    grid-template-columns: repeat(4, 1fr);
    border-top: 1.5px solid var(--nx-ink);
  }

  .nx-process-tabs__tab {
    display: flex;
    flex-direction: column;
    gap: 6px;
    align-items: flex-start;
    padding: 20px 16px;
    background: none;
    border: none;
    border-top: 3px solid transparent;
    margin-top: -1.5px;
    cursor: pointer;
    text-align: left;
    min-height: 44px;
    transition: border-color 200ms ease;
  }
  .nx-process-tabs__tab .nx-process-tabs__number,
  .nx-process-tabs__tab .nx-process-tabs__title {
    color: var(--nx-mute);
    transition: color 200ms ease;
  }
  .nx-process-tabs__tab.is-active {
    border-top-color: var(--nx-orange);
  }
  .nx-process-tabs__tab.is-active .nx-process-tabs__number {
    color: var(--nx-orange);
  }
  .nx-process-tabs__tab.is-active .nx-process-tabs__title {
    color: var(--nx-ink);
  }
  .nx-process-tabs__title {
    font-weight: 700;
    font-size: 18px;
  }

  .nx-process-tabs__panel {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 48px;
    padding-top: 40px;
  }
  .nx-process-tabs__headline {
    font-size: clamp(1.5rem, 3vw, 2.25rem);
    margin: 10px 0 14px;
  }
  .nx-process-tabs__paragraph {
    margin: 0;
    max-width: 48ch;
  }

  .nx-process-tabs__deliverables-label {
    display: block;
    margin-bottom: 8px;
  }

  .nx-process-tabs__note {
    margin-top: 32px;
  }

  @media (max-width: 860px) {
    .nx-process-tabs__row {
      grid-template-columns: repeat(2, 1fr);
    }
    .nx-process-tabs__panel {
      grid-template-columns: 1fr;
      gap: 28px;
    }
  }
</style>
