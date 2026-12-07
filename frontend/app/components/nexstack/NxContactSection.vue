<template>
  <section id="inquiry" class="nx-section nx-contact-section">
    <div class="nx-container nx-contact-section__grid">
      <div class="nx-contact-section__info nx-reveal">
        <h2 class="nx-contact-section__title">Let's start a conversation.</h2>
        <p class="nx-contact-section__lead">
          Tell me about your project, your goals, or simply say hello. I'm always open to
          discussing interesting ideas and opportunities.
        </p>
        <NxContactInfoList />
      </div>

      <div class="nx-contact-section__form nx-reveal">
        <NxContactForm />
      </div>
    </div>
  </section>
</template>

<script setup lang="ts"></script>

<style scoped>
  .nx-contact-section__grid {
    display: grid;
    grid-template-columns: 1fr 1.2fr;
    gap: 88px;
  }

  .nx-contact-section__title {
    font-size: clamp(1.75rem, 4vw, 2.75rem);
    margin: 0 0 20px;
  }
  .nx-contact-section__lead {
    margin: 0 0 40px;
    max-width: 48ch;
  }

  @media (max-width: 960px) {
    .nx-contact-section__grid {
      /* Source order already puts info before form, satisfying "stack:
         info first, form second" with no extra `order` needed. */
      grid-template-columns: 1fr;
      gap: 56px;
    }
  }
</style>
