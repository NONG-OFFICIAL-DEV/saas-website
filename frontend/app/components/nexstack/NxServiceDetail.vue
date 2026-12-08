<template>
  <section
    :id="id"
    class="nx-section nx-service-detail"
    :class="`nx-service-detail--${layout}`"
  >
    <div class="nx-container nx-service-detail__inner">
      <div class="nx-service-detail__text nx-reveal">
        <span class="nx-mono nx-mono--accent">{{ number }} · {{ name }}</span>
        <h2 class="nx-service-detail__title">{{ name }}</h2>
        <p class="nx-service-detail__lead">{{ paragraph }}</p>
        <NxFeatureList
          lettered
          :items="subServices.map((label) => ({ title: label }))"
        />
      </div>

      <div class="nx-service-detail__preview nx-reveal">
        <div class="nx-service-detail__preview-frame">
          <slot name="preview" />
        </div>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
  defineProps<{
    id: string
    number: string
    name: string
    paragraph: string
    subServices: string[]
    layout: 'left' | 'right' | 'stacked'
  }>()
</script>

<style scoped>
  .nx-service-detail__inner {
    display: grid;
    grid-template-columns: 0.85fr 1.15fr;
    gap: 56px;
    align-items: center;
  }

  /* Grid items default to min-width: auto, which refuses to shrink below
     a descendant's intrinsic content width — a mockup with its own
     explicit min-width (NxSoftwarePreview, NxDesignPreview's SVG, etc.)
     would otherwise force this whole track (and its sibling column) wider
     than the viewport instead of just scrolling inside nx-scroll-x. */
  .nx-service-detail__text,
  .nx-service-detail__preview {
    min-width: 0;
  }

  .nx-service-detail--right .nx-service-detail__text {
    order: 2;
  }
  .nx-service-detail--right .nx-service-detail__preview {
    order: 1;
  }

  .nx-service-detail--stacked .nx-service-detail__inner {
    grid-template-columns: 1fr;
  }
  .nx-service-detail--stacked .nx-service-detail__text {
    max-width: 68ch;
    margin-bottom: 40px;
  }

  .nx-service-detail__title {
    font-size: clamp(2.25rem, 5vw, 4.25rem);
    margin: 10px 0 16px;
  }
  .nx-service-detail__lead {
    margin: 0 0 28px;
    max-width: 52ch;
  }

  .nx-service-detail__preview-frame {
    transition: transform 500ms ease;
  }
  .nx-service-detail:hover .nx-service-detail__preview-frame {
    transform: translateY(-6px);
    --nx-frame-border: var(--nx-orange);
  }

  @media (max-width: 860px) {
    .nx-service-detail__inner,
    .nx-service-detail--right .nx-service-detail__inner {
      grid-template-columns: 1fr;
      gap: 32px;
    }
    .nx-service-detail__text,
    .nx-service-detail--right .nx-service-detail__text {
      order: 1;
    }
    .nx-service-detail__preview,
    .nx-service-detail--right .nx-service-detail__preview {
      order: 2;
    }
  }
</style>
