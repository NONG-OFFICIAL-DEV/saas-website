<template>
  <section class="nx-section nx-faq">
    <div class="nx-container nx-faq__grid">
      <div class="nx-reveal">
        <span class="nx-mono nx-mono--accent">FAQ</span>
        <h2 class="nx-faq__title">Before you get in touch.</h2>
      </div>

      <div class="nx-faq__list nx-reveal">
        <NxFaqItem v-for="item in items" :key="item.question" v-bind="item" />
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
  const items = [
    {
      question: 'How does a project start?',
      answer:
        'With a short discovery conversation about your goals, users and constraints — see the four-step process above.'
    },
    {
      question: 'How long does a project take?',
      answer: '[CONFIRM: typical project timelines by service type]'
    },
    {
      question: 'How is pricing set?',
      answer: '[CONFIRM: pricing model — fixed quote, hourly rate, retainer, etc.]'
    },
    {
      question: 'Do you work with existing systems and designs?',
      answer: '[CONFIRM: policy on integrating with existing systems and designs]'
    },
    {
      question: 'Who owns the code and designs?',
      answer: '[CONFIRM: code and design ownership/IP terms]'
    },
    {
      question: 'Do you support the project after launch?',
      answer: '[CONFIRM: post-launch support and maintenance terms]'
    }
  ]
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
