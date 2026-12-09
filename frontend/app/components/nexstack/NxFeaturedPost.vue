<template>
  <div class="nx-featured-post nx-reveal">
    <div class="nx-featured-post__copy">
      <div class="nx-featured-post__chips">
        <span class="nx-featured-post__chip nx-featured-post__chip--start">{{ t('resources.featured.start_here') }}</span>
        <span class="nx-featured-post__chip">{{ categoryLabel }}</span>
        <span class="nx-mono nx-featured-post__meta"
          >{{ t('resources.featured.meta', { date: formattedDate, minutes: post.readingTime }) }}</span
        >
      </div>
      <h2 class="nx-featured-post__title">{{ post.title }}</h2>
      <p class="nx-featured-post__excerpt">{{ post.excerpt }}</p>

      <button
        type="button"
        class="nx-link nx-featured-post__toggle"
        :aria-expanded="expanded"
        aria-controls="featured-post-panel"
        @click="expanded = !expanded"
      >
        {{ expanded ? t('resources.featured.show_less') : t('resources.featured.read_more') }}
        <span class="nx-featured-post__chevron" :class="{ 'is-open': expanded }" aria-hidden="true">
          <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.6">
            <path d="M4 6l4 4 4-4" stroke-linecap="round" stroke-linejoin="round" />
          </svg>
        </span>
      </button>

      <div class="nx-featured-post__panel-wrap" :class="{ 'is-open': expanded }">
        <div class="nx-featured-post__panel-inner">
          <p id="featured-post-panel" class="nx-featured-post__panel">{{ post.preview }}</p>
        </div>
      </div>
    </div>

    <div class="nx-featured-post__frame">
      <NxBrowserFrame :label="t('resources.featured.browser_frame_label')">
        <img v-if="post.cover" :src="post.cover" :alt="post.title" class="nx-featured-post__cover-image" />
        <NxResourceCoverPlaceholder v-else />
      </NxBrowserFrame>
    </div>
  </div>
</template>

<script setup lang="ts">
  import { resourceCategoryLabels, type ResourceSummary } from '#shared/utils/resourcesSchema'

  const { t } = useI18n()

  const props = defineProps<{ post: ResourceSummary }>()

  const expanded = ref(false)

  const categoryLabel = computed(() => resourceCategoryLabels[props.post.category])
  const formattedDate = computed(() =>
    new Date(props.post.date).toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric'
    })
  )
</script>

<style scoped>
  .nx-featured-post {
    display: grid;
    grid-template-columns: 1.1fr 1fr;
    gap: 56px;
    align-items: center;
  }

  .nx-featured-post__chips {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    gap: 12px;
    margin-bottom: 20px;
  }
  .nx-featured-post__chip {
    font-family: var(--nx-font-mono);
    font-weight: 500;
    font-size: 12px;
    text-transform: uppercase;
    letter-spacing: 0.1em;
    color: var(--nx-mute);
  }
  .nx-featured-post__chip--start {
    color: var(--nx-orange);
  }
  .nx-featured-post__meta {
    margin: 0;
  }

  .nx-featured-post__title {
    font-size: clamp(2.125rem, 4.4vw, 4rem);
    line-height: 1;
    margin: 0 0 16px;
  }

  .nx-featured-post__excerpt {
    max-width: 46ch;
    margin: 0 0 20px;
  }

  .nx-featured-post__toggle {
    background: none;
    border: none;
    padding: 0;
    font-size: 16px;
    cursor: pointer;
  }
  .nx-featured-post__chevron {
    display: inline-flex;
    transition: transform 300ms ease;
  }
  .nx-featured-post__chevron svg {
    width: 14px;
    height: 14px;
  }
  .nx-featured-post__chevron.is-open {
    transform: rotate(180deg);
  }

  .nx-featured-post__panel-wrap {
    display: grid;
    grid-template-rows: 0fr;
    transition: grid-template-rows 350ms ease;
  }
  .nx-featured-post__panel-wrap.is-open {
    grid-template-rows: 1fr;
  }
  .nx-featured-post__panel-inner {
    overflow: hidden;
    min-height: 0;
  }
  .nx-featured-post__panel {
    margin: 20px 0 0;
    max-width: 48ch;
    color: var(--nx-body);
  }

  .nx-featured-post__cover-image {
    display: block;
    width: 100%;
    height: auto;
  }

  @media (max-width: 860px) {
    .nx-featured-post {
      grid-template-columns: 1fr;
      gap: 32px;
    }
    .nx-featured-post__frame {
      order: -1;
    }
  }
</style>
