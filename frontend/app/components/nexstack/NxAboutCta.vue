<template>
  <section class="nx-section nx-about-cta">
    <div class="nx-container nx-about-cta__grid nx-reveal">
      <h2 class="nx-about-cta__title">
        <span class="nx-about-cta__line">{{ about.cta_title_line1 }}</span>
        <span class="nx-about-cta__line nx-about-cta__accent">{{ about.cta_title_line2 }}</span>
      </h2>

      <div class="nx-about-cta__side">
        <p class="nx-about-cta__lead">
          {{ about.cta_description }}
        </p>
        <a :href="localePath('/contact')" class="nx-btn nx-btn--primary">{{ about.cta_primary_label }} <NxArrowIcon /></a>
        <a v-if="about.email" :href="`mailto:${about.email}`" class="nx-mono nx-about-cta__email">{{ about.email }}</a>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
  const localePath = useLocalePath()

  // Same store/fetch as NxAboutHero.vue — fetchAbout()'s own `loaded` guard
  // means this is a no-op cache hit, not a second network request. Uses its
  // OWN useAsyncData key (not shared with NxAboutHero.vue) deliberately:
  // two components awaiting the same key during SSR raced in testing —
  // the second caller's await could resolve before the real fetch landed,
  // rendering the pre-fetch fallback. Separate keys avoid that dedup path
  // entirely while the store guard still avoids a duplicate fetch.
  const siteContent = useSiteContentStore()
  await useAsyncData('about-cta-content', () => siteContent.fetchAbout())
  const about = computed(() => siteContent.about)
</script>

<style scoped>
  .nx-about-cta.nx-section {
    padding: 108px 0;
  }

  .nx-about-cta__grid {
    display: grid;
    grid-template-columns: 1.7fr 1fr;
    gap: 48px;
    align-items: start;
  }

  .nx-about-cta__title {
    font-size: clamp(2.875rem, 7vw, 7rem);
    line-height: 0.9;
    margin: 0;
  }
  .nx-about-cta__line {
    display: block;
  }
  .nx-about-cta__accent {
    color: var(--nx-orange);
  }

  .nx-about-cta__side {
    max-width: 380px;
  }
  .nx-about-cta__lead {
    margin: 0 0 24px;
    font-size: 16px;
  }
  .nx-about-cta__email {
    display: inline-block;
    margin: 16px 0 0;
    color: inherit;
    text-decoration: none;
  }
  .nx-about-cta__email:hover {
    color: var(--nx-orange);
  }

  @media (max-width: 860px) {
    .nx-about-cta__grid {
      grid-template-columns: 1fr;
    }
    .nx-about-cta__side {
      max-width: none;
    }
  }
</style>
