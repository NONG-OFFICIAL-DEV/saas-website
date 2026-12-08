<template>
  <div class="nx-page">
    <NxNavbar />
    <main>
      <NxResourcesHero />

      <section class="nx-section nx-resources-featured">
        <div class="nx-container">
          <NxFeaturedPost v-if="featuredPost" :post="featuredPost" />
        </div>
      </section>

      <section id="posts" class="nx-section nx-resources-posts">
        <div class="nx-container">
          <div class="nx-resources-posts__head nx-reveal">
            <span class="nx-mono nx-mono--accent">All posts</span>
            <h2 class="nx-resources-posts__title">Read, search, filter.</h2>
          </div>

          <NxCategoryTabs
            v-model="category"
            :tabs="categoryTabs"
            :count="(id) => counts[id] ?? 0"
          />
          <NxPostSearch v-model="search" :count="matchingCount" />

          <ul v-if="rows.length" class="nx-resources-posts__list">
            <NxPostRow v-for="row in rows" :key="row.post.slug" :post="row.post" :visible="row.visible" />
          </ul>

          <div v-if="matchingCount === 0" class="nx-resources-posts__empty">
            <p>No posts match. Try a different search or category.</p>
            <button type="button" class="nx-btn nx-btn--outline" @click="reset">Reset filters</button>
          </div>

          <div v-if="hasMore" class="nx-resources-posts__more">
            <button type="button" class="nx-btn nx-btn--outline" @click="loadMore">Load more</button>
          </div>
        </div>
      </section>

      <NxEmailSignup />
      <NxResourcesCta />
    </main>
    <NxFooter />
  </div>
</template>

<script setup lang="ts">
  import { resourceCategories, resourceCategoryLabels } from '#shared/utils/resourcesSchema'

  definePageMeta({ layout: false })

  useHead({
    link: [
      {
        rel: 'stylesheet',
        href: 'https://fonts.googleapis.com/css2?family=Manrope:wght@400;500;600;700;800&family=Inter:wght@400;500;600&family=JetBrains+Mono:wght@500&display=swap'
      }
    ]
  })

  useSeoMeta({
    title: 'Resources — Notes on building for the web | Nexstack',
    description:
      'Guides and practical writing on websites, software and design, for people who want to build something good.',
    ogTitle: 'Resources — Notes on building for the web | Nexstack',
    ogDescription:
      'Guides and practical writing on websites, software and design, for people who want to build something good.',
    ogType: 'website',
    twitterCard: 'summary_large_image'
  })

  const { data } = await useAsyncData('resources-list', () => $fetch('/api/resources'))

  const allPosts = computed(() => data.value?.posts ?? [])
  const counts = computed(() => data.value?.counts ?? { all: 0 })
  const featuredPost = computed(() => allPosts.value.find((post) => post.featured) ?? allPosts.value[0])

  const categoryTabs = computed(() => [
    { id: 'all', label: 'All posts' },
    ...resourceCategories.map((category) => ({ id: category, label: resourceCategoryLabels[category] }))
  ])

  const { category, search, rows, matchingCount, hasMore, loadMore, reset } =
    useResourceFilters(allPosts)

  // No blogPost/BlogPosting entries — each post only ever expands in place
  // on this one page, there's no per-article URL for a BlogPosting's own
  // `url` to honestly point at.
  useHead({
    script: [
      {
        type: 'application/ld+json',
        innerHTML: JSON.stringify({
          '@context': 'https://schema.org',
          '@type': 'Blog',
          name: 'Nexstack Resources',
          description:
            'Guides and practical writing on websites, software and design, for people who want to build something good.',
          url: 'https://www.nexstacktech.com/resources'
        })
      }
    ]
  })

  onMounted(() => {
    document.documentElement.style.scrollBehavior = 'smooth'
  })
  onUnmounted(() => {
    document.documentElement.style.scrollBehavior = ''
  })
</script>

<style scoped>
  .nx-resources-posts__head {
    margin-bottom: 8px;
  }
  .nx-resources-posts__title {
    font-size: clamp(2.375rem, 5.6vw, 5rem);
    line-height: 0.94;
    margin: 10px 0 0;
  }

  .nx-resources-posts__list {
    list-style: none;
    margin: 0;
    padding: 0;
  }

  .nx-resources-posts__empty {
    padding: 56px 0;
    text-align: center;
    border-top: 1px solid var(--nx-line);
  }
  .nx-resources-posts__empty p {
    margin: 0 0 20px;
    color: var(--nx-mute);
  }

  .nx-resources-posts__more {
    padding-top: 32px;
    text-align: center;
  }
</style>
