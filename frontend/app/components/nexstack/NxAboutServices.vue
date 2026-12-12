<template>
  <section id="what" class="nx-section nx-about-services">
    <div class="nx-container">
      <div class="nx-about-services__head nx-reveal">
        <div>
          <span class="nx-mono nx-mono--accent">{{ about.services_tag }}</span>
          <h2 class="nx-about-services__title">{{ about.services_title }}</h2>
        </div>
        <p class="nx-about-services__intro">
          {{ about.services_intro }}
        </p>
      </div>

      <div class="nx-about-services__rows nx-reveal">
        <div v-for="(row, index) in rowsWithIcon" :key="index" class="nx-about-row">
          <div class="nx-about-row__lead">
            <span class="nx-mono nx-mono--accent nx-about-row__number">{{ String(index + 1).padStart(2, '0') }}</span>
            <span class="nx-about-row__icon" aria-hidden="true" v-html="row.icon" />
          </div>

          <div class="nx-about-row__copy">
            <h3 class="nx-about-row__title">{{ row.title }}</h3>
            <p class="nx-about-row__desc">{{ row.description }}</p>
          </div>

          <ul class="nx-about-row__list">
            <li v-for="(item, itemIndex) in row.items" :key="itemIndex">{{ item }}</li>
          </ul>

          <span class="nx-about-row__arrow" aria-hidden="true"><NxArrowIcon /></span>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
  // Row icons are decorative, not real content — stay in code, keyed by
  // position, while title/description/items come from the CMS. Own
  // useAsyncData key — see the comment in NxAboutCta.vue for why this
  // can't share a key with the other About components also calling
  // fetchAbout().
  const siteContent = useSiteContentStore()
  await useAsyncData('about-services-content', () => siteContent.fetchAbout())
  const about = computed(() => siteContent.about)

  const ROW_ICONS = [
    '<svg viewBox="0 0 32 32" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M11 9 5 16l6 7" stroke-linecap="round" stroke-linejoin="round"/><path d="M21 9l6 7-6 7" stroke-linecap="round" stroke-linejoin="round"/></svg>',
    '<svg viewBox="0 0 32 32" fill="none" stroke="currentColor" stroke-width="1.5"><rect x="9" y="4" width="14" height="24" rx="3"/><line x1="14" y1="24" x2="18" y2="24" stroke-linecap="round"/></svg>',
    '<svg viewBox="0 0 32 32" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M8 5 24 13l-7.2 2.3L14 24 8 5Z" stroke-linecap="round" stroke-linejoin="round"/></svg>'
  ]

  const rowsWithIcon = computed(() =>
    (about.value.services_rows ?? []).map((row, index) => ({ ...row, icon: ROW_ICONS[index] ?? ROW_ICONS[0] }))
  )
</script>

<style scoped>
  .nx-about-services.nx-section {
    padding: 108px 0;
  }

  .nx-about-services__head {
    display: flex;
    justify-content: space-between;
    align-items: flex-end;
    gap: 32px;
    flex-wrap: wrap;
  }
  .nx-about-services__title {
    font-size: clamp(2.375rem, 5.6vw, 5rem);
    line-height: 0.94;
    margin: 10px 0 0;
  }
  .nx-about-services__intro {
    max-width: 32ch;
    margin: 0;
    text-align: left;
  }

  .nx-about-services__rows {
    margin-top: 48px;
    border-top: 1.5px solid var(--nx-ink);
  }

  .nx-about-row {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    gap: 24px;
    padding: 48px 24px;
    border-bottom: 1px solid var(--nx-line);
    transition: background-color 200ms ease;
  }
  .nx-about-row:hover {
    background: var(--nx-tint);
  }

  .nx-about-row__lead {
    display: flex;
    flex-direction: column;
    gap: 12px;
    width: 72px;
    flex-shrink: 0;
  }
  .nx-about-row__icon {
    display: inline-flex;
    width: 40px;
    height: 40px;
    color: var(--nx-orange);
  }
  .nx-about-row__icon :deep(svg) {
    width: 100%;
    height: 100%;
  }

  .nx-about-row__copy {
    flex: 1 1 260px;
    min-width: 220px;
  }
  .nx-about-row__title {
    font-size: clamp(1.875rem, 3.8vw, 3.25rem);
    line-height: 1;
    margin: 0 0 10px;
  }
  .nx-about-row__desc {
    margin: 0;
    max-width: 42ch;
    font-size: 16px;
  }

  .nx-about-row__list {
    list-style: none;
    margin: 0;
    padding: 0;
    display: flex;
    flex-direction: column;
    gap: 8px;
    flex: 0 1 240px;
    font-size: 14px;
    color: var(--nx-body);
  }

  .nx-about-row__arrow {
    margin-left: auto;
    display: inline-flex;
    color: var(--nx-ink);
    transition:
      transform 200ms ease,
      color 200ms ease;
  }
  .nx-about-row:hover .nx-about-row__arrow {
    transform: translateX(6px);
    color: var(--nx-orange);
  }

  @media (max-width: 640px) {
    .nx-about-services__head {
      align-items: flex-start;
    }
    .nx-about-services__intro {
      text-align: left;
    }
    .nx-about-row {
      padding: 32px 0;
    }
  }
</style>
