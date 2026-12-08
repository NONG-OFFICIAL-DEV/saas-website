<template>
  <section class="nx-section nx-principle-columns">
    <div class="nx-container">
      <div class="nx-reveal">
        <span class="nx-mono nx-mono--accent">Why Nexstack</span>
        <h2 class="nx-principle-columns__title">Principles behind every product.</h2>
      </div>

      <div class="nx-principle-columns__grid nx-reveal">
        <div
          v-for="(item, index) in principles"
          :key="item.title"
          class="nx-principle-columns__col"
        >
          <span class="nx-mono nx-principle-columns__number">{{
            String(index + 1).padStart(2, '0')
          }}</span>

          <span class="nx-principle-columns__icon" aria-hidden="true">
            <svg v-if="index === 0" viewBox="0 0 36 36" fill="none" stroke="currentColor" stroke-width="1.5">
              <circle cx="18" cy="18" r="14.5" />
              <path d="M11.5 18.5l4.5 4.5 9-10" stroke-linecap="round" stroke-linejoin="round" />
            </svg>
            <svg v-else-if="index === 1" viewBox="0 0 36 36" fill="none" stroke="currentColor" stroke-width="1.5">
              <rect x="6" y="14" width="24" height="16" rx="2" />
              <path d="M14 14v-3a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v3" />
              <path d="M6 20h24" />
            </svg>
            <svg v-else-if="index === 2" viewBox="0 0 36 36" fill="none" stroke="currentColor" stroke-width="1.5">
              <rect x="8" y="8" width="20" height="20" rx="3" />
              <path d="M14 14h8v8h-8z" />
            </svg>
            <svg v-else viewBox="0 0 36 36" fill="none" stroke="currentColor" stroke-width="1.5">
              <path d="M9 18a9 9 0 0 1 15.8-6" stroke-linecap="round" />
              <path d="M27 18a9 9 0 0 1-15.8 6" stroke-linecap="round" />
              <path d="M25 8v4h-4M11 28v-4h4" stroke-linecap="round" stroke-linejoin="round" />
            </svg>
          </span>

          <h3 class="nx-principle-columns__col-title">{{ item.title }}</h3>
          <p class="nx-principle-columns__col-desc">{{ item.description }}</p>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
  const principles = [
    {
      title: 'Simple by design',
      description: 'Easy-to-use tools without unnecessary complexity.'
    },
    {
      title: 'Built for real businesses',
      description: 'Designed around the way shops, cafés and studios actually operate.'
    },
    {
      title: 'Modern technology',
      description: 'Fast, reliable software that works on the devices you already use.'
    },
    {
      title: 'Continuously evolving',
      description: 'Regular improvements, and new products as the ecosystem grows.'
    }
  ]
</script>

<style scoped>
  .nx-principle-columns__title {
    font-size: clamp(1.75rem, 4vw, 2.75rem);
    margin: 10px 0 40px;
  }

  .nx-principle-columns__grid {
    display: grid;
    grid-template-columns: repeat(4, 1fr);
    border-top: 1px solid var(--nx-line);
    border-left: 1px solid var(--nx-line);
  }

  .nx-principle-columns__col {
    padding: 32px;
    border-right: 1px solid var(--nx-line);
    border-bottom: 1px solid var(--nx-line);
  }

  .nx-principle-columns__number {
    display: block;
    color: var(--nx-orange);
    margin-bottom: 16px;
  }
  .nx-principle-columns__icon {
    display: inline-flex;
    width: 36px;
    height: 36px;
    color: var(--nx-orange);
    margin-bottom: 16px;
  }
  .nx-principle-columns__icon :deep(svg) {
    width: 100%;
    height: 100%;
  }

  .nx-principle-columns__col-title {
    font-size: 26px;
    margin: 0 0 8px;
  }
  .nx-principle-columns__col-desc {
    margin: 0;
    font-size: 16px;
  }

  @media (max-width: 860px) {
    .nx-principle-columns__grid {
      grid-template-columns: repeat(2, 1fr);
    }
  }
  @media (max-width: 520px) {
    .nx-principle-columns__grid {
      grid-template-columns: 1fr;
    }
  }
</style>
