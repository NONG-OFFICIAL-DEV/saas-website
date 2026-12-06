<template>
  <section class="nx-section nx-about-services">
    <div class="nx-container">
      <span class="nx-mono nx-reveal">What I do</span>

      <div class="nx-about-services__rows nx-reveal">
        <NxPrincipleRow
          title="Web Development"
          description="Fast, responsive websites built with modern tools and clean code."
        >
          <template #icon>
            <svg viewBox="0 0 32 32" fill="none" stroke="currentColor" stroke-width="1.5">
              <path d="M11 9 5 16l6 7" stroke-linecap="round" stroke-linejoin="round" />
              <path d="M21 9l6 7-6 7" stroke-linecap="round" stroke-linejoin="round" />
            </svg>
          </template>
        </NxPrincipleRow>

        <NxPrincipleRow
          title="Mobile &amp; Software Development"
          description="Mobile apps and custom software tailored to your workflow."
        >
          <template #icon>
            <svg viewBox="0 0 32 32" fill="none" stroke="currentColor" stroke-width="1.5">
              <rect x="9" y="4" width="14" height="24" rx="3" />
              <line x1="14" y1="24" x2="18" y2="24" stroke-linecap="round" />
            </svg>
          </template>
        </NxPrincipleRow>

        <NxPrincipleRow
          title="UI/UX Design"
          description="Interfaces that are simple, intuitive, and easy to use."
        >
          <template #icon>
            <svg viewBox="0 0 32 32" fill="none" stroke="currentColor" stroke-width="1.5">
              <path
                d="M8 5 24 13l-7.2 2.3L14 24 8 5Z"
                stroke-linecap="round"
                stroke-linejoin="round"
              />
            </svg>
          </template>
        </NxPrincipleRow>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts"></script>

<style scoped>
  .nx-about-services__rows {
    margin-top: 24px;
  }
</style>
