<template>
  <div class="nx-process-tabs">
    <div class="nx-process-tabs__row" aria-label="Development process steps">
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
        <span class="nx-mono">Step {{ active.number }}</span>
        <h3 class="nx-process-tabs__headline">{{ active.headline }}</h3>
        <p class="nx-process-tabs__paragraph">{{ active.paragraph }}</p>
      </div>
      <div class="nx-process-tabs__deliverables">
        <span class="nx-mono nx-process-tabs__deliverables-label">What you get</span>
        <NxFeatureList :items="active.deliverables.map((label) => ({ title: label }))" />
      </div>
    </div>

    <p class="nx-mono nx-process-tabs__note">Typical time: [CONFIRM]</p>
  </div>
</template>

<script setup lang="ts">
  import { computed, ref } from 'vue'

  const steps = [
    {
      number: '01',
      title: 'Discover',
      headline: 'A workshop on your goals, users and constraints.',
      paragraph:
        'We start by understanding what you need and why — your goals, your users, and any technical or business constraints we have to design around.',
      deliverables: [
        'Goals and scope document',
        'User and system review',
        'Project plan with timeline and estimate'
      ]
    },
    {
      number: '02',
      title: 'Design',
      headline: 'Structure, interface and a clickable prototype.',
      paragraph:
        'We map the structure, design the interface, and put together a clickable prototype you can react to before any code is written.',
      deliverables: [
        'Wireframes and user flows',
        'High-fidelity screens',
        'Clickable prototype and design system'
      ]
    },
    {
      number: '03',
      title: 'Develop',
      headline: 'Built in short cycles, shown every step.',
      paragraph:
        'We build in short cycles and show progress every step of the way — nothing disappears into a black box until launch day.',
      deliverables: [
        'Working builds you can review',
        'Tested code in your repository',
        'Integrations and APIs connected'
      ]
    },
    {
      number: '04',
      title: 'Deploy',
      headline: 'Hosting, pipelines, monitoring, launch and handover.',
      paragraph:
        'We set up hosting and deployment pipelines, launch the project, and hand everything over with monitoring and documentation in place.',
      deliverables: [
        'Production deployment',
        'Monitoring and backups',
        'Documentation and team handover'
      ]
    }
  ]

  const activeIndex = ref(0)
  const active = computed(() => steps[activeIndex.value]!)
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
