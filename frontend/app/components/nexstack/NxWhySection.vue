<template>
  <section class="nx-section nx-why">
    <div class="nx-container">
      <h2 class="nx-why__title nx-reveal">Technology should make business simpler.</h2>

      <div class="nx-why__rows nx-reveal">
        <NxPrincipleRow
          title="Simple by design"
          description="Easy-to-use tools without unnecessary complexity."
        >
          <template #icon>
            <svg viewBox="0 0 32 32" fill="none" stroke="currentColor" stroke-width="1.5">
              <circle cx="16" cy="16" r="13" />
              <path d="M10 16.5l4 4 8-9" stroke-linecap="round" stroke-linejoin="round" />
            </svg>
          </template>
        </NxPrincipleRow>

        <NxPrincipleRow
          title="Built for real businesses"
          description="Solutions designed around real operational needs."
        >
          <template #icon>
            <svg viewBox="0 0 32 32" fill="none" stroke="currentColor" stroke-width="1.5">
              <rect x="5" y="12" width="22" height="14" rx="2" />
              <path d="M12 12V9a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v3" />
              <path d="M5 18h22" />
            </svg>
          </template>
        </NxPrincipleRow>

        <NxPrincipleRow
          title="Connected ecosystem"
          description="Multiple products working toward better business operations."
        >
          <template #icon>
            <svg viewBox="0 0 32 32" fill="none" stroke="currentColor" stroke-width="1.5">
              <circle cx="8" cy="9" r="3" />
              <circle cx="24" cy="9" r="3" />
              <circle cx="16" cy="25" r="3" />
              <path d="M10.5 10.8L13.5 22.5M21.5 10.8L18.5 22.5M11 9h10" stroke-linecap="round" />
            </svg>
          </template>
        </NxPrincipleRow>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts"></script>

<style scoped>
  .nx-why__title {
    font-size: clamp(1.75rem, 4vw, 2.75rem);
    max-width: 24ch;
    margin: 0 0 48px;
  }
</style>
