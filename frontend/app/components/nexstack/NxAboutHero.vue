<template>
  <section class="nx-about-hero">
    <div class="nx-container">
      <p class="nx-mono nx-mono--accent nx-about-hero__eyebrow nx-hero-anim" style="animation-delay: 0ms">
        {{ about.hero_tag }}
      </p>
      <h1 class="nx-about-hero__title nx-hero-anim" style="animation-delay: 120ms">
        {{ about.hero_heading_lead }}
        <span class="nx-about-hero__accent">{{ about.hero_heading_accent }}</span>
      </h1>

      <div class="nx-about-hero__panel nx-hero-anim" style="animation-delay: 240ms">
        <div class="nx-about-hero__left">
          <p class="nx-about-hero__lead">
            {{ about.hero_description }}
          </p>
          <div class="nx-about-hero__actions">
            <a :href="localePath('/contact')" class="nx-btn nx-btn--primary">{{ about.hero_cta_primary_label }} <NxArrowIcon /></a>
            <a href="#what" class="nx-btn nx-btn--outline">{{ about.hero_cta_secondary_label }}</a>
          </div>
        </div>

        <div class="nx-about-hero__right">
          <div class="nx-about-hero__photo">
            <img v-if="about.profile_photo_url" :src="about.profile_photo_url" :alt="about.profile_name || ''" />
            <span v-else class="nx-mono" aria-hidden="true">{{ t('about.hero.photo_placeholder') }}</span>
          </div>
          <dl class="nx-about-hero__facts">
            <div class="nx-about-hero__fact">
              <dt class="nx-mono">{{ t('about.hero.fact_based_label') }}</dt>
              <dd>{{ about.profile_based_in }}</dd>
            </div>
            <div class="nx-about-hero__fact">
              <dt class="nx-mono">{{ t('about.hero.fact_role_label') }}</dt>
              <dd>{{ about.profile_role }}</dd>
            </div>
            <div class="nx-about-hero__fact">
              <dt class="nx-mono">{{ t('about.hero.fact_status_label') }}</dt>
              <dd>{{ about.profile_availability_status }}</dd>
            </div>
          </dl>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
  const { t } = useI18n()
  const localePath = useLocalePath()

  // Shared with NxAboutCta.vue — fetched once, both just read the store.
  // Own useAsyncData key — see the matching comment in NxAboutCta.vue for
  // why this can't share a key with that component.
  const siteContent = useSiteContentStore()
  await useAsyncData('about-hero-content', () => siteContent.fetchAbout())
  const about = computed(() => siteContent.about)
</script>

<style scoped>
  .nx-about-hero {
    padding: 56px 0 72px;
  }

  .nx-about-hero__eyebrow {
    margin: 0 0 20px;
  }

  .nx-about-hero__title {
    font-size: clamp(2.875rem, 8vw, 8rem);
    line-height: 0.92;
    margin: 0;
  }
  .nx-about-hero__accent {
    color: var(--nx-orange);
  }
  /* Khmer-only: "experience" + "digital" is one compound phrase but Khmer
     has no spaces to hint that to the browser's line-breaker, so at
     narrow widths it was splitting mid-word. English doesn't have this
     problem (it's allowed to wrap normally here). */
  [lang='km'] .nx-about-hero__accent {
    white-space: nowrap;
  }

  .nx-about-hero__panel {
    display: grid;
    grid-template-columns: 1.4fr 1fr;
    gap: 48px;
    align-items: start;
    margin-top: 72px;
    padding-top: 48px;
    border-top: 1px solid var(--nx-line);
  }

  .nx-about-hero__lead {
    font-size: clamp(19px, 1.9vw, 24px);
    max-width: 44ch;
    margin: 0 0 28px;
  }

  .nx-about-hero__actions {
    display: flex;
    flex-wrap: wrap;
    gap: 16px;
  }

  .nx-about-hero__right {
    display: flex;
    gap: 20px;
    border: 1px solid var(--nx-line);
    border-radius: 10px;
    padding: 20px;
  }

  .nx-about-hero__photo {
    flex-shrink: 0;
    width: 160px;
    aspect-ratio: 4 / 5;
    display: flex;
    align-items: center;
    justify-content: center;
    text-align: center;
    padding: 8px;
    border: 1.5px dashed var(--nx-line);
    border-radius: 10px;
    overflow: hidden;
  }
  .nx-about-hero__photo img {
    width: 100%;
    height: 100%;
    object-fit: cover;
    border-radius: 8px;
  }

  .nx-about-hero__facts {
    flex: 1;
    min-width: 0;
    margin: 0;
    align-self: center;
  }
  .nx-about-hero__fact {
    display: flex;
    justify-content: space-between;
    align-items: baseline;
    gap: 12px;
    padding: 10px 0;
    border-top: 1px solid var(--nx-line);
  }
  .nx-about-hero__fact:first-child {
    border-top: none;
    padding-top: 0;
  }
  .nx-about-hero__fact dd {
    margin: 0;
    color: var(--nx-ink);
    font-size: 14px;
    text-align: right;
  }

  .nx-hero-anim {
    opacity: 0;
    animation: nx-fade-up 750ms cubic-bezier(0.16, 1, 0.3, 1) forwards;
  }

  @media (max-width: 760px) {
    .nx-about-hero__panel {
      grid-template-columns: 1fr;
    }
    .nx-about-hero__right {
      flex-direction: column;
    }
  }

  @media (prefers-reduced-motion: reduce) {
    .nx-hero-anim {
      opacity: 1;
      animation: none;
    }
  }
</style>
