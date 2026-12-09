<template>
  <section id="ecosystem" class="nx-section nx-ecosystem">
    <div class="nx-container">
      <div class="nx-ecosystem__head nx-reveal">
        <div>
          <span class="nx-mono nx-mono--accent">{{ t('products.ecosystem.eyebrow') }}</span>
          <h2 class="nx-ecosystem__title">
            <span>{{ t('products.ecosystem.title_line1') }}</span>
            <span>{{ t('products.ecosystem.title_line2') }}</span>
          </h2>
        </div>
        <p class="nx-ecosystem__side">
          {{ t('products.ecosystem.side') }}
        </p>
      </div>

      <div class="nx-ecosystem__diagram nx-reveal">
        <ul class="nx-ecosystem__nodes">
          <li v-for="node in nodes" :key="node.icon" class="nx-ecosystem__node">
            <div class="nx-ecosystem__box" :class="{ 'is-dashed': node.dashed }">
              <span class="nx-ecosystem__icon" aria-hidden="true">
                <NxProductIcon :id="node.icon" />
              </span>
              <strong class="nx-ecosystem__box-name">{{ node.labelKey ? t(node.labelKey) : node.label }}</strong>
              <span v-if="node.subKey" class="nx-mono nx-ecosystem__box-sub">{{ t(node.subKey) }}</span>
              <span v-else class="nx-ecosystem__box-sub">{{ t(node.tagKey!) }}</span>
            </div>
            <div class="nx-ecosystem__connector" aria-hidden="true">
              <span class="nx-ecosystem__dot" />
            </div>
          </li>
        </ul>

        <div class="nx-ecosystem__bar">
          <span class="nx-mono nx-ecosystem__bar-label"
            >{{ t('products.ecosystem.bar_label') }}</span
          >
          <div class="nx-ecosystem__bar-items">
            <span>{{ t('products.ecosystem.bar_account') }}</span>
            <span>{{ t('products.ecosystem.bar_design') }}</span>
            <span>{{ t('products.ecosystem.bar_support') }}</span>
            <span class="nx-ecosystem__bar-accent">{{ t('products.ecosystem.bar_connect') }}</span>
          </div>
        </div>
      </div>

      <p class="nx-mono nx-ecosystem__note">
        {{ t('products.ecosystem.note') }}
      </p>
    </div>
  </section>
</template>

<script setup lang="ts">
  const { t } = useI18n()

  type EcosystemNode = {
    label?: string
    labelKey?: string
    icon: string
    tagKey?: string
    subKey?: string
    dashed?: boolean
  }

  const nodes: EcosystemNode[] = [
    { label: 'Smart Store', icon: 'smart-store', tagKey: 'products.ecosystem.tag_smart_store' },
    { label: 'Menu', icon: 'menu', tagKey: 'products.ecosystem.tag_menu' },
    { label: 'Photo Studio', icon: 'photo-studio', tagKey: 'products.ecosystem.tag_photo_studio' },
    {
      labelKey: 'products.ecosystem.node_next_product',
      icon: 'future',
      subKey: 'products.common.coming_soon',
      dashed: true
    }
  ]
</script>

<style scoped>
  .nx-ecosystem__head {
    display: grid;
    grid-template-columns: 1.5fr 1fr;
    gap: 32px;
    align-items: end;
    margin-bottom: 56px;
  }
  .nx-ecosystem__title {
    font-size: clamp(1.75rem, 6vw, 6rem);
    line-height: 0.96;
    margin: 10px 0 0;
  }
  .nx-ecosystem__title span {
    display: block;
  }
  .nx-ecosystem__side {
    color: var(--nx-mute);
    font-size: 17px;
    max-width: 40ch;
  }

  .nx-ecosystem__diagram {
    max-width: 900px;
    margin: 0 auto;
  }

  .nx-ecosystem__nodes {
    display: grid;
    grid-template-columns: repeat(4, 1fr);
    gap: 16px;
    list-style: none;
    margin: 0;
    padding: 0;
  }

  .nx-ecosystem__node {
    display: flex;
    flex-direction: column;
    align-items: center;
  }

  .nx-ecosystem__box {
    width: 100%;
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 8px;
    padding: 24px 12px;
    border: 1.5px solid var(--nx-ink);
    border-radius: 12px;
    background: var(--nx-surface);
    text-align: center;
    transition:
      transform 300ms ease,
      border-color 300ms ease;
  }
  .nx-ecosystem__box:hover {
    transform: translateY(-4px);
    border-color: var(--nx-orange);
  }
  .nx-ecosystem__box.is-dashed {
    border-style: dashed;
    border-color: var(--nx-line);
    background: transparent;
  }

  .nx-ecosystem__icon {
    display: inline-flex;
    width: 26px;
    height: 26px;
    color: var(--nx-orange);
  }
  .nx-ecosystem__icon :deep(svg) {
    width: 100%;
    height: 100%;
  }
  .nx-ecosystem__box.is-dashed .nx-ecosystem__icon {
    color: var(--nx-mute);
  }

  .nx-ecosystem__box-name {
    font-family: var(--nx-font-heading);
    font-size: 18px;
    letter-spacing: -0.02em;
    color: var(--nx-ink);
  }
  .nx-ecosystem__box.is-dashed .nx-ecosystem__box-name {
    color: var(--nx-mute);
  }
  .nx-ecosystem__box-sub {
    font-size: 12px;
    color: var(--nx-mute);
  }

  .nx-ecosystem__connector {
    position: relative;
    width: 100%;
    height: 48px;
    display: flex;
    justify-content: center;
  }
  .nx-ecosystem__connector::before {
    content: '';
    position: absolute;
    top: 0;
    bottom: 0;
    width: 1.5px;
    background: var(--nx-line);
  }
  .nx-ecosystem__dot {
    position: absolute;
    bottom: -5px;
    width: 10px;
    height: 10px;
    border-radius: 50%;
    background: var(--nx-orange);
  }

  .nx-ecosystem__bar {
    background: var(--nx-ink);
    border-radius: 12px;
    padding: 20px 24px 24px;
  }
  .nx-ecosystem__bar-label {
    display: block;
    text-align: center;
    color: var(--nx-cream);
    opacity: 0.7;
    margin-bottom: 16px;
  }
  .nx-ecosystem__bar-items {
    display: grid;
    grid-template-columns: repeat(4, 1fr);
    gap: 16px;
    text-align: center;
  }
  .nx-ecosystem__bar-items span {
    font-size: 15px;
    font-weight: 600;
    color: var(--nx-cream);
  }
  .nx-ecosystem__bar-accent {
    color: color-mix(in srgb, var(--nx-orange) 55%, var(--nx-cream)) !important;
  }

  .nx-ecosystem__note {
    margin-top: 24px;
    text-align: center;
  }

  @media (max-width: 860px) {
    .nx-ecosystem__bar-items {
      grid-template-columns: repeat(2, 1fr);
      row-gap: 12px;
    }
  }

  /* Below this width the nodes stack one-per-row, which would leave each
     connector line pointing at nothing but the next box instead of the
     shared bar — drop the connectors rather than draw a misleading line,
     the stacked order and the paragraph above already say "these connect
     to the platform below". */
  @media (max-width: 640px) {
    .nx-ecosystem__head {
      grid-template-columns: 1fr;
    }
    .nx-ecosystem__nodes {
      grid-template-columns: 1fr;
      gap: 12px;
      margin-bottom: 20px;
    }
    .nx-ecosystem__connector {
      display: none;
    }
    .nx-ecosystem__bar-items {
      grid-template-columns: 1fr;
    }
  }
</style>
