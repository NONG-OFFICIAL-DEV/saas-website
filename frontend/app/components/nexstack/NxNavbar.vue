<template>
  <header class="nx-navbar">
    <div class="nx-container nx-navbar__inner">
      <a :href="localePath('/')" class="nx-navbar__brand">
        <span class="nx-navbar__logo" aria-hidden="true">
          <span class="nx-navbar__logo-bar" />
          <span class="nx-navbar__logo-bar" />
          <span class="nx-navbar__logo-bar nx-navbar__logo-bar--accent" />
        </span>
        <span class="nx-navbar__wordmark">Nexstack</span>
      </a>

      <nav class="nx-navbar__center" :aria-label="t('nav.primary')">
        <div class="nx-nav-dropdown">
          <button
            type="button"
            class="nx-navbar__link"
            :class="{ 'is-active': isActive('/products') }"
            aria-haspopup="true"
          >
            {{ t('nav.products') }}
            <svg
              class="nx-nav-dropdown__chevron"
              viewBox="0 0 16 16"
              width="12"
              height="12"
              aria-hidden="true"
            >
              <path
                d="M4 6l4 4 4-4"
                fill="none"
                stroke="currentColor"
                stroke-width="1.5"
                stroke-linecap="round"
                stroke-linejoin="round"
              />
            </svg>
          </button>

          <div class="nx-nav-dropdown__panel">
            <div class="nx-nav-dropdown__panel-inner">
              <a
                v-for="product in navProducts"
                :key="product.id"
                :href="localePath(product.href)"
                class="nx-nav-dropdown__item"
              >
                <span class="nx-nav-dropdown__icon" aria-hidden="true">
                  <NxProductIcon :id="product.id" />
                </span>
                <span>
                  <span class="nx-nav-dropdown__name">{{ product.name }}</span>
                  <span class="nx-nav-dropdown__desc">{{ t(product.description) }}</span>
                </span>
              </a>
              <a :href="localePath('/products')" class="nx-nav-dropdown__all nx-link">
                {{ t('nav.see_all_products') }} <NxArrowIcon />
              </a>
            </div>
          </div>
        </div>

        <a
          :href="localePath('/solutions')"
          class="nx-navbar__link"
          :class="{ 'is-active': isActive('/solutions') }"
          >{{ t('nav.solutions') }}</a
        >
        <a
          :href="localePath('/resources')"
          class="nx-navbar__link"
          :class="{ 'is-active': isActive('/resources') }"
          >{{ t('nav.resources') }}</a
        >
        <a :href="localePath('/about')" class="nx-navbar__link" :class="{ 'is-active': isActive('/about') }">{{
          t('nav.about')
        }}</a>
        <a
          :href="localePath('/contact')"
          class="nx-navbar__link"
          :class="{ 'is-active': isActive('/contact') }"
          >{{ t('nav.contact') }}</a
        >
      </nav>

      <div class="nx-navbar__actions">
        <NxLanguageSwitch />
        <a :href="resolvedCtaHref" class="nx-btn nx-btn--primary">{{ resolvedCtaLabel }}</a>
      </div>

      <button
        type="button"
        class="nx-navbar__burger"
        :aria-label="t('nav.toggle_menu')"
        aria-controls="nx-mobile-panel"
        :aria-expanded="mobileOpen"
        @click="mobileOpen = !mobileOpen"
      >
        <span class="nx-navbar__burger-line" :class="{ 'is-open': mobileOpen }" />
        <span class="nx-navbar__burger-line" :class="{ 'is-open': mobileOpen }" />
        <span class="nx-navbar__burger-line" :class="{ 'is-open': mobileOpen }" />
      </button>
    </div>

    <div
      id="nx-mobile-panel"
      class="nx-navbar__mobile-panel"
      :class="{ 'is-open': mobileOpen }"
    >
      <nav class="nx-navbar__mobile-links" :aria-label="t('nav.mobile')">
        <a
          :href="localePath('/products')"
          class="nx-navbar__mobile-link"
          :class="{ 'is-active': isActive('/products') }"
          @click="mobileOpen = false"
          >{{ t('nav.products') }}</a
        >
        <a
          :href="localePath('/solutions')"
          class="nx-navbar__mobile-link"
          :class="{ 'is-active': isActive('/solutions') }"
          @click="mobileOpen = false"
          >{{ t('nav.solutions') }}</a
        >
        <a
          :href="localePath('/resources')"
          class="nx-navbar__mobile-link"
          :class="{ 'is-active': isActive('/resources') }"
          @click="mobileOpen = false"
          >{{ t('nav.resources') }}</a
        >
        <a
          :href="localePath('/about')"
          class="nx-navbar__mobile-link"
          :class="{ 'is-active': isActive('/about') }"
          @click="mobileOpen = false"
          >{{ t('nav.about') }}</a
        >
        <a
          :href="localePath('/contact')"
          class="nx-navbar__mobile-link"
          :class="{ 'is-active': isActive('/contact') }"
          @click="mobileOpen = false"
          >{{ t('nav.contact') }}</a
        >
      </nav>
      <NxLanguageSwitch class="nx-navbar__mobile-lang" />
      <a
        :href="resolvedCtaHref"
        class="nx-btn nx-btn--primary nx-navbar__mobile-cta"
        @click="mobileOpen = false"
        >{{ resolvedCtaLabel }}</a
      >
    </div>
  </header>
</template>

<script setup lang="ts">
  import { ref, computed } from 'vue'
  import { products } from '~/config/products'

  const props = withDefaults(defineProps<{ ctaLabel?: string; ctaHref?: string }>(), {
    ctaLabel: undefined,
    // /get-started and /pricing were both removed — this points at the
    // same in-page section the hero's primary button uses, since there's
    // no standalone signup/pricing page left.
    ctaHref: '/#products'
  })

  const { t } = useI18n()
  const localePath = useLocalePath()

  const resolvedCtaLabel = computed(() => props.ctaLabel ?? t('nav.cta_default'))
  const resolvedCtaHref = computed(() => localePath(props.ctaHref))

  // "Future Products" is a placeholder, not a real navigable product — the
  // dropdown only ever lists real products, same single source of truth
  // (config/products.ts) the directory/featured sections read from.
  const navProducts = products.filter((product) => product.id !== 'future')

  const mobileOpen = ref(false)
  const route = useRoute()
  // Prefix match (not just exact) against the LOCALIZED path — route.path is
  // already locale-prefixed (e.g. /km/about), so comparing against the bare
  // English path would never match on Khmer pages.
  const isActive = (path: string) => {
    const target = localePath(path)
    return route.path === target || route.path.startsWith(`${target}/`)
  }
</script>

<style scoped>
  .nx-navbar {
    position: sticky;
    top: 0;
    z-index: 50;
    isolation: isolate;
    background: var(--nx-cream);
    border-bottom: 1px solid var(--nx-line);
  }

  .nx-navbar__inner {
    display: grid;
    grid-template-columns: 1fr auto 1fr;
    align-items: center;
    gap: 32px;
    min-height: 68px;
  }

  .nx-navbar__brand {
    display: flex;
    align-items: center;
    gap: 10px;
    text-decoration: none;
    color: var(--nx-ink);
    grid-column: 1;
    justify-self: start;
  }

  .nx-navbar__logo {
    display: inline-flex;
    flex-direction: column;
    gap: 3px;
    width: 20px;
  }
  .nx-navbar__logo-bar {
    height: 3px;
    border-radius: 999px;
    background: var(--nx-ink);
  }
  .nx-navbar__logo-bar:nth-child(2) {
    width: 70%;
  }
  .nx-navbar__logo-bar--accent {
    width: 100%;
    background: var(--nx-orange);
  }

  .nx-navbar__wordmark {
    font-family: var(--nx-font-heading);
    font-weight: 800;
    letter-spacing: -0.03em;
    font-size: 20px;
  }

  .nx-navbar__center {
    display: flex;
    align-items: center;
    gap: 28px;
    grid-column: 2;
    justify-self: center;
  }

  .nx-navbar__link {
    position: relative;
    display: inline-flex;
    align-items: center;
    gap: 4px;
    background: none;
    border: none;
    padding: 0;
    font-family: inherit;
    font-size: 16px;
    font-weight: 500;
    color: var(--nx-body);
    text-decoration: none;
    cursor: pointer;
    min-height: 44px;
    transition: color 200ms ease;
  }
  .nx-navbar__link:hover {
    color: var(--nx-orange);
  }
  .nx-navbar__link.is-active {
    color: var(--nx-orange);
  }
  /* Draws in from the left on hover, then — since transform-origin flips
     the instant :hover stops, while the transform itself still animates —
     retracts out toward the right on leave instead of just reversing. */
  .nx-navbar__link::after {
    content: '';
    position: absolute;
    left: 0;
    right: 0;
    bottom: 8px;
    height: 1.5px;
    background: var(--nx-orange);
    transform: scaleX(0);
    transform-origin: right;
    transition: transform 300ms ease;
  }
  .nx-navbar__link:hover::after {
    transform: scaleX(1);
    transform-origin: left;
  }

  .nx-nav-dropdown {
    position: relative;
  }

  .nx-nav-dropdown__chevron {
    transition: transform 250ms ease;
  }
  .nx-nav-dropdown:hover .nx-nav-dropdown__chevron,
  .nx-nav-dropdown:focus-within .nx-nav-dropdown__chevron {
    transform: rotate(180deg);
  }

  /* The outer panel's hit-box sits flush against the trigger (top: 100%,
     no gap) — the old `calc(100% + 10px)` left a dead 10px strip between
     button and card that belonged to neither element's :hover footprint,
     so moving the mouse straight down into the list closed the dropdown
     before it arrived. The 10px of visual breathing room moves to
     `padding-top` here instead, and the actual card (background/border/
     shadow) lives on .nx-nav-dropdown__panel-inner below — keeps the same
     look while making the hoverable area continuous. */
  .nx-nav-dropdown__panel {
    position: absolute;
    top: 100%;
    left: 50%;
    transform: translateX(-50%);
    width: 340px;
    padding-top: 10px;
    opacity: 0;
    visibility: hidden;
    pointer-events: none;
    transition:
      opacity 250ms ease,
      visibility 250ms;
  }
  .nx-nav-dropdown:hover .nx-nav-dropdown__panel,
  .nx-nav-dropdown:focus-within .nx-nav-dropdown__panel {
    opacity: 1;
    visibility: visible;
    pointer-events: auto;
  }

  .nx-nav-dropdown__panel-inner {
    background: var(--nx-surface);
    border: 1px solid var(--nx-line);
    border-radius: 12px;
    padding: 12px;
    box-shadow: 0 16px 40px rgba(23, 23, 23, 0.1);
    transform: translateY(-8px);
    transition: transform 250ms ease;
  }
  .nx-nav-dropdown:hover .nx-nav-dropdown__panel-inner,
  .nx-nav-dropdown:focus-within .nx-nav-dropdown__panel-inner {
    transform: translateY(0);
  }

  .nx-nav-dropdown__item {
    display: flex;
    align-items: flex-start;
    gap: 14px;
    padding: 12px;
    border-radius: 8px;
    text-decoration: none;
    color: var(--nx-ink);
    transition: background-color 200ms ease;
  }
  .nx-nav-dropdown__item:hover {
    background: var(--nx-tint);
  }

  .nx-nav-dropdown__icon {
    display: inline-flex;
    width: 22px;
    height: 22px;
    flex-shrink: 0;
    color: var(--nx-orange);
    margin-top: 2px;
  }
  .nx-nav-dropdown__icon :deep(svg) {
    width: 100%;
    height: 100%;
  }

  .nx-nav-dropdown__name {
    display: block;
    font-weight: 700;
  }
  .nx-nav-dropdown__desc {
    display: block;
    font-size: 14px;
    color: var(--nx-mute);
    margin-top: 2px;
  }

  .nx-nav-dropdown__all {
    display: inline-flex;
    margin: 8px 12px 4px;
    font-size: 14px;
  }

  .nx-navbar__actions {
    display: flex;
    align-items: center;
    gap: 20px;
    grid-column: 3;
    justify-self: end;
  }

  .nx-navbar__burger {
    display: none;
    grid-column: 3;
    justify-self: end;
    flex-direction: column;
    justify-content: center;
    gap: 5px;
    width: 44px;
    height: 44px;
    background: none;
    border: 1px solid var(--nx-line);
    border-radius: 8px;
    cursor: pointer;
  }
  .nx-navbar__burger-line {
    width: 20px;
    height: 1.5px;
    margin-inline: auto;
    background: var(--nx-ink);
    transition: transform 250ms ease, opacity 250ms ease;
  }
  .nx-navbar__burger-line.is-open:nth-child(1) {
    transform: translateY(6.5px) rotate(45deg);
  }
  .nx-navbar__burger-line.is-open:nth-child(2) {
    opacity: 0;
  }
  .nx-navbar__burger-line.is-open:nth-child(3) {
    transform: translateY(-6.5px) rotate(-45deg);
  }

  .nx-navbar__mobile-panel {
    display: none;
  }

  @media (max-width: 860px) {
    .nx-navbar__center,
    .nx-navbar__actions {
      display: none;
    }
    .nx-navbar__burger {
      display: flex;
    }
    .nx-navbar__mobile-panel {
      display: block;
      max-height: 0;
      opacity: 0;
      overflow: hidden;
      border-top: 1px solid transparent;
      transition:
        max-height 450ms ease,
        opacity 450ms ease;
    }
    .nx-navbar__mobile-panel.is-open {
      max-height: 600px;
      opacity: 1;
      border-top-color: var(--nx-line);
    }
    .nx-navbar__mobile-links {
      display: flex;
      flex-direction: column;
      padding: 8px 16px 0;
    }
    .nx-navbar__mobile-link {
      padding: 14px 4px;
      font-size: 18px;
      font-weight: 600;
      color: var(--nx-ink);
      text-decoration: none;
      border-bottom: 1px solid var(--nx-line);
    }
    .nx-navbar__mobile-link.is-active {
      color: var(--nx-orange);
    }
    .nx-navbar__mobile-lang {
      margin: 16px 16px 0;
    }
    .nx-navbar__mobile-cta {
      display: flex;
      margin: 16px;
    }
  }
</style>
