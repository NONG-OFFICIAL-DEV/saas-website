<template>
  <li
    class="nx-post-row"
    :class="{ 'is-hidden': !visible, 'is-expanded': expanded }"
    :inert="!visible"
  >
    <button
      type="button"
      class="nx-post-row__toggle"
      :aria-expanded="expanded"
      :aria-controls="panelId"
      :tabindex="visible ? 0 : -1"
      @click="expanded = !expanded"
    >
      <span class="nx-mono nx-post-row__date">{{ formattedDate }}</span>
      <span class="nx-post-row__chip">{{ categoryLabel }}</span>
      <span class="nx-post-row__copy">
        <span class="nx-post-row__title">{{ post.title }}</span>
        <span class="nx-post-row__excerpt-wrap" :class="{ 'is-collapsed': expanded }">
          <span class="nx-post-row__excerpt-inner">
            <span class="nx-post-row__excerpt">{{ post.excerpt }}</span>
          </span>
        </span>
      </span>
      <span class="nx-mono nx-post-row__time">{{ t('resources.post.reading_time', { minutes: post.readingTime }) }}</span>
      <span class="nx-post-row__chevron" :class="{ 'is-open': expanded }" aria-hidden="true">
        <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.6">
          <path d="M4 6l4 4 4-4" stroke-linecap="round" stroke-linejoin="round" />
        </svg>
      </span>
    </button>

    <div class="nx-post-row__panel-wrap" :class="{ 'is-open': expanded }">
      <div class="nx-post-row__panel-inner">
        <div :id="panelId" class="nx-post-row__panel">
          <p class="nx-post-row__excerpt-full">{{ post.excerpt }}</p>
          <p class="nx-post-row__preview">{{ post.preview }}</p>
        </div>
      </div>
    </div>
  </li>
</template>

<script setup lang="ts">
  import { resourceCategoryLabels, type ResourceSummary } from '#shared/utils/resourcesSchema'

  const { t } = useI18n()

  const props = defineProps<{ post: ResourceSummary; visible: boolean }>()

  const expanded = ref(false)
  const panelId = `post-row-panel-${props.post.slug}`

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
  .nx-post-row {
    border-top: 1px solid var(--nx-line);
    max-height: 220px;
    opacity: 1;
    overflow: hidden;
    transition:
      max-height 550ms ease,
      opacity 550ms ease,
      border-color 550ms ease;
  }
  .nx-post-row.is-hidden {
    max-height: 0;
    opacity: 0;
    border-top-color: transparent;
  }
  /* The collapsible panel adds height beyond the collapsed row's own
     220px cap — bump the ceiling whenever it's open so the expand
     animation isn't clipped by the filter-collapse max-height. */
  .nx-post-row.is-expanded {
    max-height: 650px;
  }

  .nx-post-row__toggle {
    display: flex;
    align-items: center;
    gap: 24px;
    width: 100%;
    padding: 24px 12px;
    background: none;
    border: none;
    text-align: left;
    font-family: inherit;
    color: inherit;
    cursor: pointer;
    transition: background-color 200ms ease;
  }
  .nx-post-row.is-hidden .nx-post-row__toggle {
    padding-top: 0;
    padding-bottom: 0;
  }
  .nx-post-row__toggle:hover {
    background: var(--nx-tint);
  }
  .nx-post-row__toggle:hover .nx-post-row__title {
    color: var(--nx-orange);
  }
  .nx-post-row__toggle:hover .nx-post-row__chevron {
    color: var(--nx-orange);
  }

  .nx-post-row__date {
    flex-shrink: 0;
    width: 110px;
  }

  .nx-post-row__chip {
    flex-shrink: 0;
    font-family: var(--nx-font-mono);
    font-weight: 500;
    font-size: 11px;
    text-transform: uppercase;
    letter-spacing: 0.08em;
    color: var(--nx-orange);
    border: 1px solid var(--nx-orange);
    border-radius: 999px;
    padding: 3px 10px;
  }

  .nx-post-row__copy {
    flex: 1;
    min-width: 0;
    display: flex;
    flex-direction: column;
    gap: 4px;
  }
  .nx-post-row__title {
    font-family: var(--nx-font-heading);
    font-weight: 700;
    font-size: clamp(1.175rem, 1.4vw, 1.575rem);
    color: var(--nx-ink);
    transition: color 200ms ease;
  }
  /* Collapses smoothly (in sync with the panel below opening) rather than
     disappearing instantly on click — an instant removal here caused the
     date/chip beside it to visually jump mid-animation, since the header
     row's own height would change abruptly while the panel was still
     mid-transition. */
  .nx-post-row__excerpt-wrap {
    display: grid;
    grid-template-rows: 1fr;
    transition: grid-template-rows 350ms ease;
  }
  .nx-post-row__excerpt-wrap.is-collapsed {
    grid-template-rows: 0fr;
  }
  .nx-post-row__excerpt-inner {
    overflow: hidden;
    min-height: 0;
  }
  .nx-post-row__excerpt {
    display: block;
    font-size: 15px;
    color: var(--nx-body);
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
  }

  .nx-post-row__time {
    flex-shrink: 0;
    color: var(--nx-mute);
  }

  .nx-post-row__chevron {
    flex-shrink: 0;
    display: inline-flex;
    color: var(--nx-ink);
    transition:
      transform 300ms ease,
      color 200ms ease;
  }
  .nx-post-row__chevron svg {
    width: 16px;
    height: 16px;
  }
  .nx-post-row__chevron.is-open {
    transform: rotate(180deg);
  }

  /* grid-rows 0fr -> 1fr animates height without knowing the pixel value
     up front — the inner wrapper's overflow:hidden clips during the tween. */
  .nx-post-row__panel-wrap {
    display: grid;
    grid-template-rows: 0fr;
    transition: grid-template-rows 350ms ease;
  }
  .nx-post-row__panel-wrap.is-open {
    grid-template-rows: 1fr;
  }
  .nx-post-row__panel-inner {
    overflow: hidden;
    min-height: 0;
  }
  .nx-post-row__panel {
    padding: 0 12px 28px;
  }
  .nx-post-row__excerpt-full {
    margin: 0 0 12px;
    font-size: 16px;
    color: var(--nx-ink);
  }
  .nx-post-row__preview {
    margin: 0;
    max-width: 68ch;
    font-size: 15px;
    color: var(--nx-body);
  }

  @media (max-width: 760px) {
    .nx-post-row__toggle {
      flex-wrap: wrap;
    }
    .nx-post-row__date {
      order: 1;
    }
    .nx-post-row__chip {
      order: 2;
    }
    .nx-post-row__copy {
      order: 3;
      flex-basis: 100%;
    }
    .nx-post-row__time {
      order: 4;
    }
    .nx-post-row__chevron {
      order: 5;
      margin-left: auto;
    }
    .nx-post-row {
      max-height: 280px;
    }
  }
</style>
