<template>
  <article class="nx-featured-tile" :style="{ gridColumn: `span ${span}` }">
    <div class="nx-featured-tile__head">
      <span class="nx-featured-tile__icon" aria-hidden="true">
        <slot name="icon" />
      </span>
      <span class="nx-mono">{{ categoryLine }}</span>
    </div>

    <h3 class="nx-featured-tile__name">{{ name }}</h3>
    <p class="nx-featured-tile__desc">{{ description }}</p>

    <div class="nx-featured-tile__chips">
      <span v-for="chip in chips" :key="chip" class="nx-featured-tile__chip">{{ chip }}</span>
    </div>

    <div class="nx-featured-tile__preview">
      <div class="nx-featured-tile__preview-frame">
        <slot name="preview" />
      </div>
    </div>

    <a :href="href" class="nx-link nx-featured-tile__link"
      >{{ t('products.common.explore') }} {{ name }} <NxArrowIcon
    /></a>
  </article>
</template>

<script setup lang="ts">
  const { t } = useI18n()

  defineProps<{
    categoryLine: string
    name: string
    description: string
    chips: string[]
    href: string
    span: 5 | 7
  }>()
</script>

<style scoped>
  .nx-featured-tile {
    padding: 32px;
    border-right: 1px solid var(--nx-line);
    border-bottom: 1px solid var(--nx-line);
    display: flex;
    flex-direction: column;
    /* Grid items default to min-width: auto — without this, the Photo
       Studio calendar preview's own min-width forces this whole grid
       track (and the grid) wider than the viewport instead of just
       scrolling inside its frame's own nx-scroll-x body. */
    min-width: 0;
  }

  .nx-featured-tile__head {
    display: flex;
    align-items: center;
    gap: 12px;
    margin-bottom: 16px;
  }
  .nx-featured-tile__icon {
    display: inline-flex;
    width: 36px;
    height: 36px;
    border: 1px solid var(--nx-line);
    border-radius: 8px;
    align-items: center;
    justify-content: center;
    color: var(--nx-orange);
  }
  .nx-featured-tile__icon :deep(svg) {
    width: 18px;
    height: 18px;
  }

  .nx-featured-tile__name {
    font-size: 26px;
    margin: 0 0 8px;
  }
  .nx-featured-tile__desc {
    margin: 0 0 16px;
  }

  .nx-featured-tile__chips {
    display: flex;
    flex-wrap: wrap;
    gap: 8px;
    margin-bottom: 24px;
  }
  .nx-featured-tile__chip {
    font-size: 12px;
    font-weight: 700;
    padding: 4px 10px;
    border-radius: 6px;
    border: 1px solid var(--nx-line);
    color: var(--nx-mute);
  }

  .nx-featured-tile__preview {
    margin-bottom: 24px;
  }
  .nx-featured-tile__preview-frame {
    transition: transform 500ms ease;
  }
  .nx-featured-tile:hover .nx-featured-tile__preview-frame {
    transform: translateY(-6px);
    --nx-frame-border: var(--nx-orange);
  }

  .nx-featured-tile__link {
    margin-top: auto;
    align-self: flex-start;
  }

  @media (max-width: 860px) {
    .nx-featured-tile {
      grid-column: span 12 !important;
    }
  }
</style>
