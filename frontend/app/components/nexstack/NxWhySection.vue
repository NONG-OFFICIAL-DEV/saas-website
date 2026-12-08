<template>
  <section class="nx-section nx-why">
    <div class="nx-container nx-why__grid">
      <div class="nx-why__head nx-reveal">
        <span class="nx-mono nx-mono--accent">Why Nexstack</span>
        <h2 class="nx-why__title">Technology should make business simpler.</h2>
      </div>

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
  .nx-why__grid {
    display: grid;
    grid-template-columns: 0.85fr 1.1fr;
    gap: 64px;
    align-items: start;
  }

  .nx-why__title {
    font-size: clamp(1.75rem, 4vw, 2.75rem);
    margin: 10px 0 0;
  }

  .nx-why__rows {
    border-top: 1px solid var(--nx-line);
    border-bottom: 1px solid var(--nx-line);
  }

  @media (max-width: 860px) {
    .nx-why__grid {
      grid-template-columns: 1fr;
      gap: 32px;
    }
  }
</style>
